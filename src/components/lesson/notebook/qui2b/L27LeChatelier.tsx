"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { SvgToggle } from "../fis2b/ondas";

/** Química 2.º Bachillerato · 6 Equilibrio químico · 4. Principio de Le Châtelier. */

/** N₂ + 3 H₂ ⇌ 2 NH₃; ΔH = −92 kJ. Fracción de NH₃ en el equilibrio (orientativa) según temperatura y presión. */
export const YIELD: Record<string, number> = { "baja-alta": 70, "baja-baja": 30, "alta-alta": 25, "alta-baja": 5 };
/** Reto: temperatura baja y presión alta dan el mayor porcentaje de NH₃; el catalizador no lo cambia. */
export const TARGET = { hot: false, highP: true };

type State = { hot: boolean; highP: boolean; cat: boolean; checked: boolean };
const INITIAL: State = { hot: true, highP: false, cat: false, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const b = (x: unknown, d: boolean) => (typeof x === "boolean" ? x : d);
  return { hot: b(s.hot, true), highP: b(s.highP, false), cat: b(s.cat, false), checked: s.checked === true };
};

export const yieldOf = (hot: boolean, highP: boolean) => YIELD[`${hot ? "alta" : "baja"}-${highP ? "alta" : "baja"}`];

export function checkHaber(hot: boolean, highP: boolean, cat: boolean) {
  const y = yieldOf(hot, highP);
  if (!hot && highP)
    return { ok: true, message: `Conseguido: ${y} % de NH₃. Como la síntesis es exotérmica, enfriar la desplaza a la derecha; y como pasa de 4 moles de gas a 2, la presión alta también.${cat ? " El catalizador no cambia el porcentaje, solo hace que se alcance antes." : " Un catalizador no cambiaría el porcentaje, solo la rapidez."}` };
  if (hot) return { ok: false, message: `${y} % de NH₃. La reacción desprende calor: al calentar, el sistema lo «gasta» desplazándose hacia los reactivos.` };
  return { ok: false, message: `${y} % de NH₃. A la izquierda hay 4 moles de gas y a la derecha 2: ¿qué presión favorece el lado con menos moles?` };
}

export default function L27LeChatelier() {
  const [state, setState] = useNotebookState("qui2b-27", INITIAL, validate);
  const result = state.checked ? checkHaber(state.hot, state.highP, state.cat) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;
  const y = yieldOf(state.hot, state.highP);

  const pages: NotebookPage[] = [
    {
      title: "El sistema se opone",
      beats: 3,
      tutor: {
        say: ["Si se perturba un equilibrio, el sistema se desplaza en el sentido que contrarresta la perturbación."],
        doubts: [{ id: "K", label: "¿Cambia K?", message: "Al añadir o quitar sustancias o cambiar la presión, K no cambia: el sistema reajusta las concentraciones hasta volver a Q = K. Solo la temperatura cambia el valor de K." }],
      },
    },
    {
      title: "Temperatura y presión",
      beats: 3,
      tutor: {
        say: ["La temperatura actúa como un reactivo más (endotérmica) o un producto más (exotérmica)."],
        doubts: [{ id: "inerte", label: "¿Y si añado un gas inerte?", message: "A volumen constante no cambian las presiones parciales, así que no se desplaza. A presión constante, aumenta el volumen y actúa como una bajada de presión." }],
      },
    },
    {
      title: "Las condiciones de Haber",
      done: solved,
      tutor: {
        say: ["Elige temperatura, presión y catalizador para obtener el mayor porcentaje de amoniaco en el equilibrio."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "ΔH = −92 kJ y se pasa de 4 moles de gas a 2." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-27" title="Principio de Le Châtelier" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; añadir un reactivo">El sistema se opone</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un equilibrio N₂ + 3 H₂ ⇌ 2 NH₃ en reposo: las concentraciones no cambian.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se añade H₂ de golpe. Ahora Q &lt; K.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El sistema gasta parte del H₂ añadido formando NH₃, hasta volver a Q = K. Retirar NH₃ tiene el mismo efecto.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Concentraciones antes y después de añadir hidrógeno">
                    <line x1={60} y1={30} x2={60} y2={260} stroke={C.muted} />
                    <line x1={60} y1={260} x2={440} y2={260} stroke={C.muted} />
                    <text x={440} y={278} textAnchor="end" fontSize={10} fill={C.muted}>t</text>
                    <path d={beat >= 1 ? `M60,140 H200 V70 C240,95 270,105 440,108` : "M60,140 H440"} fill="none" stroke={C.secant} strokeWidth={2.4} />
                    <path d={beat >= 2 ? "M60,200 H200 C240,180 270,175 440,173" : "M60,200 H440"} fill="none" stroke={C.curve} strokeWidth={2.4} />
                    <text x={70} y={132} fontSize={11} fill={C.secant}>{hsub("H₂")}</text>
                    <text x={70} y={192} fontSize={11} fill={C.curve}>{hsub("NH₃")}</text>
                    {beat >= 1 && <text x={206} y={64} fontSize={11} fill={C.ink}>{hsub("se añade H₂")}</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Demostrar; calor y moles de gas">Temperatura y presión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Temperatura</strong>: al calentar, se favorece el sentido endotérmico; al enfriar, el exotérmico. Es lo único que cambia K.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Presión</strong> (reduciendo el volumen): se favorece el lado con menos moles de gas.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Un catalizador acelera por igual las dos reacciones: no desplaza el equilibrio.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Efecto de la temperatura y la presión">
                    {[
                      ["↑ T", "sentido endotérmico"],
                      ["↓ T", "sentido exotérmico"],
                      ["↑ p", "menos moles de gas"],
                      ["catalizador", "no se desplaza"],
                    ].map(([a, b], i) =>
                      (i < 2 && beat >= 0) || (i === 2 && beat >= 1) || (i === 3 && beat >= 2) ? (
                        <g key={a}>
                          <rect x={60} y={40 + i * 62} width={360} height={46} rx={6} fill="#fffef7" stroke={C.muted} />
                          <text x={80} y={68 + i * 62} fontSize={14} fill={C.point}>{a}</text>
                          <text x={400} y={68 + i * 62} textAnchor="end" fontSize={13} fill={C.ink}>{b}</text>
                        </g>
                      ) : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Las condiciones de Haber</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En la síntesis del amoniaco, N₂ + 3 H₂ ⇌ 2 NH₃ con ΔH = −92 kJ, elige las condiciones que dan el mayor porcentaje de NH₃ en el equilibrio.</p>
                <p className="nb-caption">Pulsa los tres interruptores; la barra muestra el porcentaje de NH₃.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: condiciones de la síntesis del amoniaco">
                  <line x1={60} y1={200} x2={420} y2={200} stroke={C.muted} />
                  <rect x={200} y={200 - y * 2.2} width={80} height={y * 2.2} fill={`${color}99`} />
                  <text x={240} y={192 - y * 2.2} textAnchor="middle" fontSize={14} fill={color}>{hsub(`${y} % de NH₃`)}</text>
                  {state.cat && <text x={300} y={190} fontSize={11} fill={C.muted}>se alcanza antes</text>}
                  <SvgToggle x={110} y={248} label="temperatura" value={state.hot ? "alta" : "baja"} text={state.hot ? "alta" : "baja"} color={C.curve} onToggle={() => setState((s) => ({ ...s, hot: !s.hot, checked: false }))} />
                  <SvgToggle x={240} y={248} label="presión" value={state.highP ? "alta" : "baja"} text={state.highP ? "alta" : "baja"} color={C.secant} onToggle={() => setState((s) => ({ ...s, highP: !s.highP, checked: false }))} />
                  <SvgToggle x={370} y={248} label="catalizador" value={state.cat ? "sí" : "no"} text={state.cat ? "sí" : "no"} color={C.point} onToggle={() => setState((s) => ({ ...s, cat: !s.cat, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
