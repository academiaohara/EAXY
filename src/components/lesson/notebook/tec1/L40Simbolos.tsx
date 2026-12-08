"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Battery, Lamp, Resistor, Wire } from "../fq3/circuito";
import { Buzzer, Dot, Fuse, Motor, PAPER, PushButton, Switch } from "./circuitos";

/** Tecnología 1.º ESO · 06 Iniciación a la electricidad · 3. Símbolos y esquemas eléctricos. */

/** Símbolos que se pueden poner en un hueco del esquema (0 es el hueco vacío). */
export const SYMBOLS = ["vacío", "interruptor", "lámpara", "motor", "zumbador", "fusible"] as const;
/** El montaje real, recorrido desde el polo +: interruptor, lámpara y motor. */
export const ANSWER = [1, 2, 3] as const;
const WHERE = ["junto al polo +", "en medio", "junto al polo −"];

type State = { slots: number[]; checked: boolean };
const INITIAL: State = { slots: [0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.slots) && s.slots.length === 3 && s.slots.every((v) => Number.isInteger(v) && v >= 0 && v < SYMBOLS.length);
  return { slots: ok ? (s.slots as number[]) : [0, 0, 0], checked: s.checked === true };
};

export function checkSchematic(slots: readonly number[]) {
  if (slots.some((v) => v === 0)) return { ok: false, message: "Aún queda algún hueco sin símbolo." };
  const wrong = slots.findIndex((v, k) => v !== ANSWER[k]);
  if (wrong === -1) return { ok: true, message: "Conseguido: interruptor, lámpara y motor, en el mismo orden que en el montaje. El esquema dice lo mismo con tres símbolos." };
  return { ok: false, message: `El hueco ${wrong + 1} (${WHERE[wrong]}) no coincide con el montaje: ahí no va ${SYMBOLS[slots[wrong]] === "lámpara" ? "una" : "un"} ${SYMBOLS[slots[wrong]]}.` };
}

/** Dibuja el símbolo k centrado en (x, y). */
function Symbol({ k, x, y }: { k: number; x: number; y: number }) {
  if (k === 1) return <Switch x={x} y={y} closed={false} />;
  if (k === 2) return <Lamp x={x} y={y} />;
  if (k === 3) return <Motor x={x} y={y} />;
  if (k === 4) return <Buzzer x={x} y={y} />;
  if (k === 5) return <Fuse x={x} y={y} />;
  return <rect x={x - 18} y={y - 16} width={36} height={32} rx={4} fill={PAPER} stroke={C.muted} strokeDasharray="4 3" />;
}

/** Hueco del esquema que cambia de símbolo al pulsarlo. */
function Slot({ k, x, y, value, onNext }: { k: number; x: number; y: number; value: number; onNext: () => void }) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`hueco ${k + 1}: ${SYMBOLS[value]}`}
      onClick={onNext}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onNext();
        }
      }}
      style={{ cursor: "pointer" }}
    >
      <rect x={x - 24} y={y - 22} width={48} height={44} fill="transparent" />
      <rect x={x - 18} y={y - 16} width={36} height={32} fill={PAPER} />
      <Symbol k={value} x={x} y={y} />
    </g>
  );
}

/** Montaje real: los objetos dibujados de forma sencilla. */
function RealBoard() {
  return (
    <g>
      <rect x={30} y={34} width={50} height={60} rx={4} fill={`${C.secant}33`} stroke={C.ink} />
      <text x={55} y={68} textAnchor="middle" fontSize={11} fill={C.ink}>
        4,5 V
      </text>
      <text x={40} y={30} fontSize={11} fill={C.ink}>
        +
      </text>
      <path d="M40,34 C40,14 150,14 150,40" fill="none" stroke={C.derivative} strokeWidth={2} />
      <rect x={130} y={40} width={44} height={26} rx={4} fill={`${C.muted}33`} stroke={C.ink} />
      <line x1={152} y1={53} x2={164} y2={42} stroke={C.ink} strokeWidth={3} />
      <path d="M174,53 C200,53 214,40 238,40" fill="none" stroke={C.derivative} strokeWidth={2} />
      <path d="M240,72 C228,60 228,36 250,30 C272,36 272,60 260,72 z" fill="#fff6c8" stroke={C.ink} />
      <rect x={240} y={72} width={20} height={14} fill={`${C.muted}55`} stroke={C.ink} />
      <path d="M260,80 C290,80 300,60 330,60" fill="none" stroke={C.derivative} strokeWidth={2} />
      <circle cx={350} cy={60} r={20} fill={`${C.tangent}33`} stroke={C.ink} />
      <path d="M350,60 L350,36 M350,60 L371,72 M350,60 L329,72" stroke={C.ink} strokeWidth={2} />
      <path d="M370,64 C420,70 420,110 200,112 C80,114 70,110 70,94" fill="none" stroke={C.curve} strokeWidth={2} />
      <text x={152} y={84} textAnchor="middle" fontSize={10} fill={C.muted}>
        interruptor
      </text>
      <text x={250} y={100} textAnchor="middle" fontSize={10} fill={C.muted}>
        bombilla
      </text>
      <text x={350} y={96} textAnchor="middle" fontSize={10} fill={C.muted}>
        motor
      </text>
    </g>
  );
}

export default function L40Simbolos() {
  const [state, setState] = useNotebookState("tec1-40", INITIAL, validate);
  const result = state.checked ? checkSchematic(state.slots) : null;
  const solved = result?.ok === true;
  const next = (k: number) => setState((s) => ({ slots: s.slots.map((v, i) => (i === k ? (v + 1) % SYMBOLS.length : v)), checked: false }));
  const wire = solved ? C.tangent : C.ink;

  const pages: NotebookPage[] = [
    {
      title: "Símbolos normalizados",
      beats: 2,
      tutor: {
        say: ["Un esquema no dibuja el aspecto de las piezas: usa un símbolo que todo el mundo reconoce."],
        doubts: [{ id: "pila", label: "¿Cuál es el polo + de la pila?", message: "La placa larga y fina. La corta y gruesa es el polo −." }],
      },
    },
    {
      title: "Leer un esquema",
      beats: 2,
      tutor: {
        say: ["Para leer un esquema se recorre el camino desde el polo + hasta volver al polo −."],
        doubts: [{ id: "cruce", label: "¿Qué significa un cruce sin punto?", message: "Que los cables pasan uno sobre otro sin tocarse. Solo el punto indica que están unidos." }],
      },
    },
    {
      title: "Pasa el montaje a esquema",
      done: solved,
      tutor: {
        say: ["Recorre el montaje desde el polo + y pon cada símbolo en su hueco."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Sigue el cable rojo desde el +: ¿qué objeto encuentras primero?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-40" title="Símbolos y esquemas eléctricos" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · un dibujo que todos leen igual">Símbolos normalizados</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un esquema eléctrico representa el circuito con símbolos unidos por líneas rectas, horizontales y verticales.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada componente tiene su símbolo: los receptores, los elementos de control y los de protección.</p>
                    <Note tone="blue">El esquema dice qué hay y cómo está unido, no cómo es por fuera.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Símbolos de pila, interruptor, pulsador, lámpara, motor, zumbador, fusible y resistencia">
                    {[
                      { x: 90, y: 70, name: "pila", el: <Battery x={90} y={64} /> },
                      { x: 210, y: 70, name: "interruptor", el: <Switch x={210} y={64} closed={false} /> },
                      { x: 330, y: 70, name: "pulsador", el: <PushButton x={330} y={64} /> },
                      { x: 90, y: 150, name: "lámpara", el: <Lamp x={90} y={144} /> },
                    ].map(({ x, y, name, el }) => (
                      <g key={name}>
                        {name !== "pila" && <line x1={x - 30} x2={x + 30} y1={y - 6} y2={y - 6} stroke={C.ink} strokeWidth={2} />}
                        {name === "pila" && <line x1={x} x2={x} y1={y - 30} y2={y + 18} stroke={C.ink} strokeWidth={2} />}
                        {el}
                        <text x={x} y={y + 38} textAnchor="middle" fontSize={12} fill={C.ink}>
                          {name}
                        </text>
                      </g>
                    ))}
                    {beat >= 1 &&
                      [
                        { x: 210, y: 150, name: "motor", el: <Motor x={210} y={144} /> },
                        { x: 330, y: 150, name: "zumbador", el: <Buzzer x={330} y={144} /> },
                        { x: 150, y: 240, name: "fusible", el: <Fuse x={150} y={234} /> },
                        { x: 290, y: 240, name: "resistencia", el: <Resistor x={290} y={234} /> },
                      ].map(({ x, y, name, el }) => (
                        <g key={name}>
                          <line x1={x - 32} x2={x + 32} y1={y - 6} y2={y - 6} stroke={C.ink} strokeWidth={2} />
                          {el}
                          <text x={x} y={y + 38} textAnchor="middle" fontSize={12} fill={C.ink}>
                            {name}
                          </text>
                        </g>
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · del polo + al polo −">Leer un esquema</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se empieza en el polo + de la pila (placa larga), se sigue la línea y se nombra cada componente hasta volver al polo −.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si el camino vuelve al polo − sin cortes, el circuito funciona. Un punto en un cruce une los cables; sin punto, se cruzan sin tocarse.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Esquema con pila, interruptor, lámpara y motor, recorrido desde el polo positivo">
                    <Wire points={[[80, 160], [80, 70], [200, 70]]} color={beat >= 1 ? C.tangent : C.ink} />
                    <Wire points={[[228, 70], [400, 70], [400, 147]]} color={beat >= 1 ? C.tangent : C.ink} />
                    <Wire points={[[400, 173], [400, 250], [254, 250]]} color={beat >= 1 ? C.tangent : C.ink} />
                    <Wire points={[[226, 250], [80, 250], [80, 160]]} color={beat >= 1 ? C.tangent : C.ink} />
                    <Battery x={80} y={160} />
                    <Switch x={214} y={70} closed />
                    <Lamp x={400} y={160} />
                    <Motor x={240} y={250} />
                    <line x1={300} x2={300} y1={40} y2={110} stroke={C.muted} strokeWidth={1.5} />
                    <line x1={140} x2={140} y1={220} y2={290} stroke={C.muted} strokeWidth={1.5} />
                    <Dot x={140} y={250} color={C.muted} />
                    <text x={306} y={106} fontSize={11} fill={C.muted}>
                      sin punto: no se tocan
                    </text>
                    <text x={146} y={290} fontSize={11} fill={C.muted}>
                      con punto: unidos
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Pasa el montaje a esquema</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Arriba tienes un montaje real. Completa su esquema: pon en cada hueco el símbolo que corresponde, recorriendo el camino desde el polo +.</p>
                <p className="nb-caption">Pulsa un hueco para cambiar su símbolo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: esquema de un montaje con pila, interruptor, bombilla y motor">
                  <RealBoard />
                  <Wire points={[[70, 215], [70, 160], [410, 160], [410, 285], [70, 285], [70, 215]]} color={wire} />
                  <Battery x={70} y={215} />
                  <Slot k={0} x={170} y={160} value={state.slots[0]} onNext={() => next(0)} />
                  <Slot k={1} x={310} y={160} value={state.slots[1]} onNext={() => next(1)} />
                  <Slot k={2} x={240} y={285} value={state.slots[2]} onNext={() => next(2)} />
                  <text x={170} y={196} textAnchor="middle" fontSize={11} fill={C.muted}>
                    1
                  </text>
                  <text x={310} y={196} textAnchor="middle" fontSize={11} fill={C.muted}>
                    2
                  </text>
                  <text x={240} y={258} textAnchor="middle" fontSize={11} fill={C.muted}>
                    3
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
