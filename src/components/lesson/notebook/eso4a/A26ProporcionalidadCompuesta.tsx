"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

export type RelChoice = "none" | "D" | "I";

export type PropCompuestaState = {
  relMeters: RelChoice;
  relHours: RelChoice;
  days: number;
  checked: boolean;
};

const D_LEFT = 64;
const D_RIGHT = 436;
const D_MAX = 16;
const xDays = (d: number) => D_LEFT + (d / D_MAX) * (D_RIGHT - D_LEFT);

export const INITIAL_PROP_COMPUESTA: PropCompuestaState = {
  relMeters: "none",
  relHours: "none",
  days: 8,
  checked: false,
};

const isRel = (v: unknown): v is RelChoice => v === "none" || v === "D" || v === "I";

const validate = (raw: unknown): PropCompuestaState => {
  const s = (raw ?? {}) as Partial<PropCompuestaState>;
  return {
    relMeters: isRel(s.relMeters) ? s.relMeters : "none",
    relHours: isRel(s.relHours) ? s.relHours : "none",
    days: Math.round(num(s.days, INITIAL_PROP_COMPUESTA.days, 0, D_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de proporcionalidad compuesta:
 * Excavadora: 10 h/día y 1 000 m → 8 días. ¿Con 12 h/día y 600 m?
 * - metros → días: Directa (D)
 * - horas/día → días: Inversa (I)
 * - resultado: 8 · (600/1 000) · (10/12) = 4 días
 */
export function checkProporcionalidadCompuesta(
  relMeters: RelChoice,
  relHours: RelChoice,
  days: number,
) {
  if (relMeters === "none" || relHours === "none") {
    return {
      ok: false,
      message: "Pulsa primero si cada magnitud (metros de zanja y horas al día) es Directa o Inversa respecto a los días.",
    };
  }
  if (relMeters !== "D") {
    return {
      ok: false,
      message: "Revisa «Metros → Días»: abrir más metros de zanja exige más días (al mismo ritmo), así que es Directa.",
    };
  }
  if (relHours !== "I") {
    return {
      ok: false,
      message: "Revisa «Horas/día → Días»: trabajando más horas cada día se necesitan menos días, así que es Inversa.",
    };
  }
  if (days !== 4) {
    return {
      ok: false,
      message: `Las relaciones son correctas, pero marcas ${es(days)} días. Al multiplicar por 600/1 000 (directa) y 10/12 (inversa): 8 · 0,6 · 10/12 = 4 días.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: metros es directa (600/1 000), horas/día es inversa (10/12) y 8 · (600/1 000) · (10/12) = 4 días.",
  };
}

export default function A26ProporcionalidadCompuesta() {
  const [state, setState] = useNotebookState("n4a-26", INITIAL_PROP_COMPUESTA, validate);
  const result = state.checked
    ? checkProporcionalidadCompuesta(state.relMeters, state.relHours, state.days)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Comparar de una en una",
      beats: 3,
      tutor: {
        say: ["Coloca la incógnita al final y analiza cada magnitud solo respecto a ella."],
        doubts: [
          {
            id: "orden-compuesta",
            label: "¿En qué orden multiplico las razones?",
            message: "Como el producto es conmutativo, el orden de las razones no altera el resultado; lo clave es no invertir una directa ni dejar derecha una inversa.",
          },
        ],
      },
    },
    {
      title: "Cuando una magnitud es inversa",
      beats: 3,
      tutor: {
        say: ["Si una magnitud es inversa respecto a la incógnita, su razón se invierte."],
        doubts: [
          {
            id: "invertir",
            label: "¿Por qué se invierte 10/8 en 8/10?",
            message: "Porque al trabajar más horas al día (10 en vez de 8), hacen falta menos días: multiplicamos por 8/10 < 1.",
          },
        ],
      },
    },
    {
      title: "Dos magnitudes inversas",
      beats: 3,
      tutor: {
        say: ["Pueden aparecer dos o más magnitudes inversas a la vez: se invierte la razón de cada una."],
        doubts: [
          {
            id: "dos-inversas",
            label: "¿Pueden ser todas inversas?",
            message: "Sí: más bocas de riego y más caudal en cada una reducen el tiempo de vaciado.",
          },
        ],
      },
    },
    {
      title: "Reto: la excavadora",
      done: solved,
      tutor: {
        say: ["Clasifica cada magnitud respecto a los días y coloca la marca en el resultado."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Metros → Días es directa (600/1 000 = 3/5) y Horas/día → Días es inversa (10/12 = 5/6). Multiplica 8 · 3/5 · 5/6.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-26"
      title="Proporcionalidad compuesta"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_PROP_COMPUESTA)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · más de dos magnitudes">Comparar de una en una</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Si <strong>15 vacas</strong> comen <strong>294 kg</strong> de pienso en <strong>7 días</strong>, ¿cuánto comen <strong>10 vacas</strong> en <strong>30 días</strong>? Colocamos la incógnita en la última columna.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Comparamos cada magnitud por separado con los kilos:</p>
                    <Formula tex="\text{vacas} \to \text{kg: directa } \left(\dfrac{10}{15}\right) \qquad \text{días} \to \text{kg: directa } \left(\dfrac{30}{7}\right)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Multiplicamos el dato conocido por ambas razones:</p>
                    <Formula tex="x = 294 \cdot \dfrac{10}{15} \cdot \dfrac{30}{7} = 840\text{ kg}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de proporcionalidad compuesta con vacas, días y kilos">
                    {/* Cabecera tabla */}
                    <rect x={44} y={40} width={120} height={36} fill={`${C.curve}18`} stroke={C.curve} strokeWidth={1.5} />
                    <rect x={164} y={40} width={120} height={36} fill={`${C.curve}18`} stroke={C.curve} strokeWidth={1.5} />
                    <rect x={284} y={40} width={152} height={36} fill={`${C.point}1c`} stroke={C.point} strokeWidth={1.5} />
                    <text x={104} y={63} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>Vacas</text>
                    <text x={224} y={63} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>Días</text>
                    <text x={360} y={63} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>Pienso (kg)</text>

                    {/* Fila 1 */}
                    <rect x={44} y={76} width={120} height={40} fill="#fff" stroke={C.ink} strokeOpacity={0.35} />
                    <rect x={164} y={76} width={120} height={40} fill="#fff" stroke={C.ink} strokeOpacity={0.35} />
                    <rect x={284} y={76} width={152} height={40} fill="#fff" stroke={C.ink} strokeOpacity={0.35} />
                    <text x={104} y={101} textAnchor="middle" fontSize={15} fill={C.ink}>15</text>
                    <text x={224} y={101} textAnchor="middle" fontSize={15} fill={C.ink}>7</text>
                    <text x={360} y={101} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.ink}>294</text>

                    {/* Fila 2 */}
                    <rect x={44} y={116} width={120} height={40} fill="#fff" stroke={C.ink} strokeOpacity={0.35} />
                    <rect x={164} y={116} width={120} height={40} fill="#fff" stroke={C.ink} strokeOpacity={0.35} />
                    <rect x={284} y={116} width={152} height={40} fill={`${C.tangent}14`} stroke={C.ink} strokeOpacity={0.35} />
                    <text x={104} y={141} textAnchor="middle" fontSize={15} fill={C.ink}>10</text>
                    <text x={224} y={141} textAnchor="middle" fontSize={15} fill={C.ink}>30</text>
                    <text x={360} y={141} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.tangent}>
                      {beat >= 2 ? "840 kg" : "x"}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={54} y={176} width={166} height={44} rx={8} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={1.3} />
                        <text x={137} y={196} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>Vacas → kg: Directa</text>
                        <text x={137} y={213} textAnchor="middle" fontSize={13} fill={C.ink}>razón: 10 / 15</text>

                        <rect x={240} y={176} width={186} height={44} rx={8} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={1.3} />
                        <text x={333} y={196} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>Días → kg: Directa</text>
                        <text x={333} y={213} textAnchor="middle" fontSize={13} fill={C.ink}>razón: 30 / 7</text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={64} y={242} width={352} height={44} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={240} y={269} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.tangent}>
                          x = 294 · (10/15) · (30/7) = 840 kg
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
              <PageHeading eyebrow="Explicar · invertir la razón">Cuando una magnitud es inversa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Una cuadrilla trabajando <strong>8 h/día</strong> construye <strong>400 m²</strong> en <strong>15 días</strong>. ¿Cuántos días tarda en construir <strong>600 m²</strong> trabajando <strong>10 h/día</strong>?
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Más pared es más días (<strong>directa</strong>), pero más horas/día es menos días (<strong>inversa</strong>, se invierte):</p>
                    <Formula tex="x = 15 \cdot \dfrac{600}{400} \cdot \dfrac{8}{10} = 18\text{ días}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>Atención</span>: si no inviertes la razón de horas/día (10/8 en lugar de 8/10), saldrían 28,125 días: ¡trabajar más horas al día daría más días!
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla con una magnitud directa y otra inversa">
                    <rect x={44} y={38} width={120} height={36} fill={`${C.curve}18`} stroke={C.curve} strokeWidth={1.5} />
                    <rect x={164} y={38} width={132} height={36} fill={`${C.secant}1c`} stroke={C.secant} strokeWidth={1.5} />
                    <rect x={296} y={38} width={140} height={36} fill={`${C.point}1c`} stroke={C.point} strokeWidth={1.5} />
                    <text x={104} y={61} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>Pared (m²)</text>
                    <text x={230} y={61} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.secant}>Horas / día</text>
                    <text x={366} y={61} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>Días</text>

                    <rect x={44} y={74} width={120} height={38} fill="#fff" stroke={C.ink} strokeOpacity={0.35} />
                    <rect x={164} y={74} width={132} height={38} fill="#fff" stroke={C.ink} strokeOpacity={0.35} />
                    <rect x={296} y={74} width={140} height={38} fill="#fff" stroke={C.ink} strokeOpacity={0.35} />
                    <text x={104} y={98} textAnchor="middle" fontSize={15} fill={C.ink}>400</text>
                    <text x={230} y={98} textAnchor="middle" fontSize={15} fill={C.ink}>8</text>
                    <text x={366} y={98} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.ink}>15</text>

                    <rect x={44} y={112} width={120} height={38} fill="#fff" stroke={C.ink} strokeOpacity={0.35} />
                    <rect x={164} y={112} width={132} height={38} fill="#fff" stroke={C.ink} strokeOpacity={0.35} />
                    <rect x={296} y={112} width={140} height={38} fill={`${C.tangent}14`} stroke={C.ink} strokeOpacity={0.35} />
                    <text x={104} y={136} textAnchor="middle" fontSize={15} fill={C.ink}>600</text>
                    <text x={230} y={136} textAnchor="middle" fontSize={15} fill={C.ink}>10</text>
                    <text x={366} y={136} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.tangent}>
                      {beat >= 1 ? "18 días" : "x"}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={44} y={170} width={186} height={48} rx={8} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={1.4} />
                        <text x={137} y={191} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>Directa: se mantiene</text>
                        <text x={137} y={209} textAnchor="middle" fontSize={14} fill={C.ink}>600 / 400 = 1,5</text>

                        <rect x={248} y={170} width={188} height={48} rx={8} fill={`${C.secant}14`} stroke={C.secant} strokeWidth={1.4} />
                        <text x={342} y={191} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.secant}>Inversa: se invierte</text>
                        <text x={342} y={209} textAnchor="middle" fontSize={14} fill={C.ink}>8 / 10 = 0,8</text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={64} y={238} width={352} height={48} rx={8} fill={`${INK.red}10`} stroke={INK.red} strokeWidth={1.4} />
                        <text x={240} y={260} textAnchor="middle" fontSize={13} fontWeight={600} fill={INK.red}>
                          ✕ Sin invertir: 15 · (600/400) · (10/8) ≈ 28,13 días
                        </text>
                        <text x={240} y={278} textAnchor="middle" fontSize={12} fill={C.tangent}>
                          ✓ Invirtiendo la inversa: 15 · 1,5 · 0,8 = 18 días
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
              <PageHeading eyebrow="Explicar · las dos inversas">Dos magnitudes inversas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Con <strong>3 bocas de riego</strong> de <strong>1,5 l/s</strong> cada una, un aljibe se vacía en <strong>8 h</strong>. ¿Cuántas horas tarda con <strong>4 bocas</strong> de <strong>0,9 l/s</strong>?
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Ambas magnitudes son <strong>inversas</strong> respecto al tiempo: más bocas y más caudal vacían el aljibe antes.</p>
                    <Formula tex="x = 8 \cdot \dfrac{3}{4} \cdot \dfrac{1{,}5}{0{,}9} = 8 \cdot \dfrac{3}{4} \cdot \dfrac{5}{3} = 10\text{ h}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Regla general: <strong>directa</strong> → razón nueva/vieja; <strong>inversa</strong> → razón vieja/nueva.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Vaciado de aljibe con dos magnitudes inversas">
                    <text x={44} y={40} fontSize={14} fill={C.muted}>
                      Caudal total = bocas · caudal de cada boca
                    </text>

                    <rect x={44} y={64} width={182} height={74} rx={10} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={135} y={90} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>Situación 1</text>
                    <text x={135} y={112} textAnchor="middle" fontSize={14} fill={C.ink}>3 · 1,5 = 4,5 l/s</text>
                    <text x={135} y={130} textAnchor="middle" fontSize={13} fill={C.muted}>→ tarda 8 h</text>

                    <rect x={254} y={64} width={182} height={74} rx={10} fill={`${C.point}12`} stroke={C.point} strokeWidth={1.6} />
                    <text x={345} y={90} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>Situación 2</text>
                    <text x={345} y={112} textAnchor="middle" fontSize={14} fill={C.ink}>4 · 0,9 = 3,6 l/s</text>
                    <text x={345} y={130} textAnchor="middle" fontSize={13} fill={C.tangent}>
                      {beat >= 1 ? "→ tarda 10 h" : "→ ¿x horas?"}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={60} y={166} width={360} height={52} rx={8} fill={`${C.tangent}16`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={240} y={197} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.tangent}>
                          8 · (3/4) · (1,5/0,9) = 10 h
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <text x={240} y={252} textAnchor="middle" fontSize={13} fill={C.ink}>
                          Comprobación: 4,5 l/s · 8 h = 3,6 l/s · 10 h = 36 (mismo volumen)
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">La excavadora</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Una excavadora, trabajando <strong>10 h/día</strong>, abre <strong>1 000 m</strong> de zanja en <strong>8 días</strong>. ¿Cuántos días tarda en abrir <strong>600 m</strong> trabajando <strong>12 h/día</strong>?
                </p>
                <p>1. Pulsa en el gráfico si cada magnitud respecto a los días es <strong>Directa</strong> o <strong>Inversa</strong>.</p>
                <p>2. Arrastra la marca hasta los días que tarda.</p>
                <Note tone="blue">
                  Metros → Días: <strong>{state.relMeters === "none" ? "sin elegir" : state.relMeters === "D" ? "Directa" : "Inversa"}</strong> · Horas/día → Días:{" "}
                  <strong>{state.relHours === "none" ? "sin elegir" : state.relHours === "D" ? "Directa" : "Inversa"}</strong> · Días: <strong>{es(state.days)}</strong>.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: clasificar relaciones y ajustar días de la excavadora">
                  {/* Tabla resumen */}
                  <text x={36} y={32} fontSize={13} fill={C.muted} pointerEvents="none">
                    1 000 m · 10 h/día → 8 días   |   600 m · 12 h/día → ? días
                  </text>

                  {/* Selector 1: Metros -> Días */}
                  <g data-notebook-interactive="true">
                    <text x={36} y={66} fontSize={14} fontWeight={600} fill={C.curve} pointerEvents="none">
                      Metros → Días:
                    </text>
                    {(["D", "I"] as const).map((opt, idx) => {
                      const active = state.relMeters === opt;
                      const bx = 180 + idx * 124;
                      return (
                        <g
                          key={opt}
                          role="button"
                          tabIndex={0}
                          aria-label={`Metros respecto a días: ${opt === "D" ? "Directa" : "Inversa"}`}
                          style={{ cursor: "pointer" }}
                          onClick={() => setState((s) => ({ ...s, relMeters: opt, checked: false }))}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setState((s) => ({ ...s, relMeters: opt, checked: false }));
                            }
                          }}
                        >
                          <rect
                            x={bx}
                            y={46}
                            width={110}
                            height={30}
                            rx={8}
                            fill={active ? `${C.curve}28` : "#ffffff"}
                            stroke={active ? C.curve : C.muted}
                            strokeWidth={active ? 2 : 1.2}
                          />
                          <text
                            x={bx + 55}
                            y={66}
                            textAnchor="middle"
                            fontSize={13}
                            fontWeight={active ? 700 : 500}
                            fill={active ? C.curve : C.ink}
                            pointerEvents="none"
                          >
                            {opt === "D" ? "Directa" : "Inversa"}
                          </text>
                        </g>
                      );
                    })}
                  </g>

                  {/* Selector 2: Horas/día -> Días */}
                  <g data-notebook-interactive="true">
                    <text x={36} y={114} fontSize={14} fontWeight={600} fill={C.point} pointerEvents="none">
                      Horas/día → Días:
                    </text>
                    {(["D", "I"] as const).map((opt, idx) => {
                      const active = state.relHours === opt;
                      const bx = 180 + idx * 124;
                      return (
                        <g
                          key={opt}
                          role="button"
                          tabIndex={0}
                          aria-label={`Horas al día respecto a días: ${opt === "D" ? "Directa" : "Inversa"}`}
                          style={{ cursor: "pointer" }}
                          onClick={() => setState((s) => ({ ...s, relHours: opt, checked: false }))}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setState((s) => ({ ...s, relHours: opt, checked: false }));
                            }
                          }}
                        >
                          <rect
                            x={bx}
                            y={94}
                            width={110}
                            height={30}
                            rx={8}
                            fill={active ? `${C.point}28` : "#ffffff"}
                            stroke={active ? C.point : C.muted}
                            strokeWidth={active ? 2 : 1.2}
                          />
                          <text
                            x={bx + 55}
                            y={114}
                            textAnchor="middle"
                            fontSize={13}
                            fontWeight={active ? 700 : 500}
                            fill={active ? C.point : C.ink}
                            pointerEvents="none"
                          >
                            {opt === "D" ? "Directa" : "Inversa"}
                          </text>
                        </g>
                      );
                    })}
                  </g>

                  {/* Expresión reflejando las elecciones */}
                  <rect x={44} y={142} width={392} height={36} rx={8} fill="#f7f9fe" stroke="#cfd8ea" pointerEvents="none" />
                  <text x={240} y={165} textAnchor="middle" fontSize={14} fill={C.ink} pointerEvents="none">
                    {`8 · (${state.relMeters === "I" ? "1 000 / 600" : state.relMeters === "D" ? "600 / 1 000" : "?"}) · (${state.relHours === "D" ? "12 / 10" : state.relHours === "I" ? "10 / 12" : "?"})`}
                  </text>

                  {/* Escala fija de días 0..16 */}
                  <text x={36} y={208} fontSize={13} fontWeight={600} fill={C.ink} pointerEvents="none">
                    Arrastra el resultado sobre la escala (días):
                  </text>
                  {[0, 4, 8, 12, 16].map((d) => (
                    <g key={d} pointerEvents="none">
                      <line x1={xDays(d)} y1={230} x2={xDays(d)} y2={266} stroke="#dfe5f2" strokeWidth={1.2} />
                      <text x={xDays(d)} y={286} textAnchor="middle" fontSize={12} fill={C.muted}>
                        {d} días
                      </text>
                    </g>
                  ))}
                  <line x1={D_LEFT} y1={248} x2={D_RIGHT} y2={248} stroke={C.ink} strokeOpacity={0.25} strokeWidth={2} pointerEvents="none" />
                  <rect
                    x={D_LEFT}
                    y={240}
                    width={Math.max(0, xDays(state.days) - D_LEFT)}
                    height={16}
                    rx={8}
                    fill={`${solved ? C.tangent : C.point}33`}
                    stroke={solved ? C.tangent : C.point}
                    strokeWidth={1.6}
                    pointerEvents="none"
                  />
                  <text
                    x={xDays(state.days)}
                    y={226}
                    textAnchor="middle"
                    fontSize={14}
                    fontWeight={700}
                    fill={solved ? C.tangent : C.point}
                    pointerEvents="none"
                  >
                    {es(state.days)} días
                  </text>
                  <DraggablePoint
                    x={xDays(state.days)}
                    y={248}
                    label="Días que tarda la excavadora"
                    color={solved ? C.tangent : C.point}
                    step={(D_RIGHT - D_LEFT) / D_MAX}
                    onMove={(mx) => {
                      const raw = ((mx - D_LEFT) / (D_RIGHT - D_LEFT)) * D_MAX;
                      const snapped = Math.round(Math.max(0, Math.min(D_MAX, raw)));
                      setState((s) => ({ ...s, days: snapped, checked: false }));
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
