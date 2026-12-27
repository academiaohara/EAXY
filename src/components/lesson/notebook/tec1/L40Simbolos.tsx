"use client";

import type { Dispatch, SetStateAction } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { Resistor } from "../fq3/circuito";
import { Badge, CadBackdrop, IsoBlock, TPAL, TecDefs, q, useLiveClock, useTecId } from "./dibujo-tec";
import { Buzzer, CurrentFlow, Dot, Fuse, Motor, PAPER, PushButton, Switch, TechBattery, TechLamp } from "./circuitos";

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
function Symbol({ k, x, y, phase }: { k: number; x: number; y: number; phase: number }) {
  if (k === 1) return <Switch x={x} y={y} closed={false} />;
  if (k === 2) return <TechLamp x={x} y={y} />;
  if (k === 3) return <Motor x={x} y={y} angle={phase} />;
  if (k === 4) return <Buzzer x={x} y={y} />;
  if (k === 5) return <Fuse x={x} y={y} />;
  return <rect x={q(x - 18)} y={q(y - 16)} width={36} height={32} rx={5} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.3} strokeDasharray="4 3" />;
}

/** Hueco del esquema que cambia de símbolo al pulsarlo. */
function Slot({ k, x, y, value, phase, onNext }: { k: number; x: number; y: number; value: number; phase: number; onNext: () => void }) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`hueco ${k + 1}: ${SYMBOLS[value]}`}
      data-notebook-interactive="true"
      onClick={(e) => {
        e.stopPropagation();
        onNext();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          onNext();
        }
      }}
      style={{ cursor: "pointer" }}
    >
      <rect x={x - 24} y={y - 22} width={48} height={44} fill="transparent" />
      <rect x={x - 20} y={y - 17} width={40} height={34} rx={5} fill={PAPER} stroke={value === 0 ? TPAL.blueprint : TPAL.panelBorder} strokeWidth={1} />
      <Symbol k={value} x={x} y={y} phase={phase} />
    </g>
  );
}

/** Montaje real 2.5D: pila de petaca, interruptor basculante, bombilla y motor. */
function RealBoard({ id, spinning, angle }: { id: string; spinning: boolean; angle: number }) {
  const rotDeg = q((angle * 180) / Math.PI);
  return (
    <g>
      <rect x={22} y={36} width={436} height={100} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />

      {/* Pila 4,5 V 2.5D */}
      <IsoBlock x={36} y={54} w={44} h={58} dx={5} dy={-4} frontFill={`url(#${id}-steel)`} topFill={TPAL.steelLight} sideFill={TPAL.steelDark} stroke={TPAL.steelStroke} />
      <rect x={42} y={44} width={7} height={10} rx={1} fill={TPAL.copperMid} stroke={TPAL.copperDark} />
      <rect x={67} y={47} width={7} height={7} rx={1} fill={TPAL.steelMid} stroke={TPAL.steelStroke} />
      <text x={45} y={41} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.warn}>
        +
      </text>
      <text x={71} y={43} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.blueprint}>
        −
      </text>
      <text x={58} y={88} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        4,5 V
      </text>

      {/* Cable rojo + -> interruptor */}
      <path d="M46,44 C46,24 148,24 148,54" fill="none" stroke={TPAL.warn} strokeWidth={2.2} />
      <rect x={126} y={54} width={48} height={24} rx={4} fill={TPAL.panel} stroke={TPAL.steelStroke} strokeWidth={1.3} />
      <line x1={146} y1={66} x2={164} y2={56} stroke={TPAL.ink} strokeWidth={3} strokeLinecap="round" />
      <circle cx={146} cy={66} r={3} fill={TPAL.copperMid} />

      {/* Cable interruptor -> bombilla */}
      <path d="M174,66 C202,66 218,56 244,56" fill="none" stroke={TPAL.warn} strokeWidth={2.2} />
      {spinning && <circle cx={260} cy={66} r={22} fill="#facc15" fillOpacity={0.22} />}
      <path d="M250,79 C238,67 238,44 260,38 C282,44 282,67 270,79 z" fill={spinning ? "#fef08a" : "#fffbeb"} stroke={TPAL.ink} strokeWidth={1.3} />
      <rect x={250} y={79} width={20} height={13} rx={2} fill={TPAL.steelMid} stroke={TPAL.steelStroke} />

      {/* Cable bombilla -> motor */}
      <path d="M270,85 C304,85 316,66 344,66" fill="none" stroke={TPAL.warn} strokeWidth={2.2} />
      <circle cx={368} cy={66} r={20} fill={spinning ? TPAL.okSoft : TPAL.steelLight} stroke={spinning ? TPAL.ok : TPAL.steelStroke} strokeWidth={1.5} />
      <g transform={spinning ? `rotate(${rotDeg} 368 66)` : undefined}>
        <path d="M368,66 L368,48 M368,66 L383,75 M368,66 L353,75" stroke={spinning ? TPAL.ok : TPAL.ink} strokeWidth={2.4} strokeLinecap="round" />
      </g>
      <circle cx={368} cy={66} r={3.5} fill={TPAL.ink} />

      {/* Cable azul vuelta al polo − */}
      <path d="M388,68 C432,74 432,124 220,124 C96,124 72,122 72,112" fill="none" stroke={TPAL.blueprint} strokeWidth={2.2} />

      <text x={150} y={96} textAnchor="middle" fontSize={10} fontWeight={600} fill={TPAL.muted}>
        interruptor
      </text>
      <text x={260} y={108} textAnchor="middle" fontSize={10} fontWeight={600} fill={TPAL.muted}>
        bombilla
      </text>
      <text x={368} y={102} textAnchor="middle" fontSize={10} fontWeight={600} fill={TPAL.muted}>
        motor
      </text>
    </g>
  );
}

function L40Body({
  page,
  beat,
  state,
  setState,
}: {
  page: number;
  beat: number;
  state: State;
  setState: Dispatch<SetStateAction<State>>;
}) {
  const id = useTecId();
  const t = useLiveClock(true, 1.3);

  if (page === 0) {
    const row1 = [
      { x: 78, y: 92, name: "pila", el: <TechBattery x={78} y={86} />, battery: true },
      { x: 186, y: 92, name: "interruptor", el: <Switch x={186} y={86} closed={false} /> },
      { x: 294, y: 92, name: "pulsador", el: <PushButton x={294} y={86} /> },
      { x: 402, y: 92, name: "lámpara", el: <TechLamp x={402} y={86} /> },
    ];
    const row2 = [
      { x: 78, y: 214, name: "motor", el: <Motor x={78} y={208} /> },
      { x: 186, y: 214, name: "zumbador", el: <Buzzer x={186} y={208} /> },
      { x: 294, y: 214, name: "fusible", el: <Fuse x={294} y={208} /> },
      { x: 402, y: 214, name: "resistencia", el: <Resistor x={402} y={208} /> },
    ];

    return (
      <>
        <PageHeading eyebrow="Explicar; un dibujo que todos leen igual">Símbolos normalizados</PageHeading>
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
              <TecDefs id={id} />
              <CadBackdrop id={id} title="CATÁLOGO DE SÍMBOLOS NORMALIZADOS" />

              {row1.map(({ x, y, name, el, battery }) => (
                <g key={name}>
                  <rect x={x - 46} y={y - 44} width={92} height={98} rx={7} fill="#ffffff" stroke={TPAL.panelBorder} />
                  {battery ? (
                    <line x1={x} x2={x} y1={y - 34} y2={y + 18} stroke={TPAL.ink} strokeWidth={2} />
                  ) : (
                    <line x1={x - 32} x2={x + 32} y1={y - 6} y2={y - 6} stroke={TPAL.ink} strokeWidth={2} />
                  )}
                  {el}
                  <text x={x} y={y + 40} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={TPAL.ink}>
                    {name}
                  </text>
                </g>
              ))}

              {beat >= 1 &&
                row2.map(({ x, y, name, el }) => (
                  <g key={name}>
                    <rect x={x - 46} y={y - 44} width={92} height={98} rx={7} fill="#ffffff" stroke={TPAL.panelBorder} />
                    <line x1={x - 32} x2={x + 32} y1={y - 6} y2={y - 6} stroke={TPAL.ink} strokeWidth={2} />
                    {el}
                    <text x={x} y={y + 40} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={TPAL.ink}>
                      {name}
                    </text>
                  </g>
                ))}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const active = beat >= 1;
    return (
      <>
        <PageHeading eyebrow="Explicar; del polo + al polo −">Leer un esquema</PageHeading>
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
              <TecDefs id={id} />
              <CadBackdrop id={id} title="LECTURA DEL POLO + AL POLO − Y CRUCES" />

              <rect x={24} y={42} width={432} height={190} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />

              <CurrentFlow
                points={[
                  [88, 136],
                  [88, 72],
                  [200, 72],
                ]}
                active={active}
                phase={t}
                color={active ? TPAL.ok : TPAL.ink}
              />
              <CurrentFlow
                points={[
                  [228, 72],
                  [392, 72],
                  [392, 123],
                ]}
                active={active}
                phase={t}
                color={active ? TPAL.ok : TPAL.ink}
              />
              <CurrentFlow
                points={[
                  [392, 149],
                  [392, 202],
                  [254, 202],
                ]}
                active={active}
                phase={t}
                color={active ? TPAL.ok : TPAL.ink}
              />
              <CurrentFlow
                points={[
                  [226, 202],
                  [88, 202],
                  [88, 136],
                ]}
                active={active}
                phase={t}
                color={active ? TPAL.ok : TPAL.ink}
              />

              <TechBattery x={88} y={136} />
              <Switch x={214} y={72} closed />
              <TechLamp x={392} y={136} glow={active ? 0.85 : 0} />
              <Motor x={240} y={202} on={active} angle={t * 5} />

              {/* Cruce sin punto */}
              <rect x={24} y={244} width={206} height={54} rx={7} fill="#ffffff" stroke={TPAL.panelBorder} />
              <line x1={48} x2={88} y1={271} y2={271} stroke={TPAL.ink} strokeWidth={2} />
              <line x1={68} x2={68} y1={251} y2={291} stroke={TPAL.muted} strokeWidth={1.8} />
              <Badge x={156} y={271} text="sin punto: no se tocan" tone="neutral" w={128} />

              {/* Cruce con punto */}
              <rect x={250} y={244} width={206} height={54} rx={7} fill="#ffffff" stroke={TPAL.panelBorder} />
              <line x1={274} x2={314} y1={271} y2={271} stroke={TPAL.ink} strokeWidth={2} />
              <line x1={294} x2={294} y1={251} y2={291} stroke={TPAL.muted} strokeWidth={1.8} />
              <Dot x={294} y={271} color={TPAL.blueprint} />
              <Badge x={382} y={271} text="con punto: unidos" tone="blue" w={120} />
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkSchematic(state.slots) : null;
  const solved = result?.ok === true;
  const next = (k: number) => setState((s) => ({ slots: s.slots.map((v, i) => (i === k ? (v + 1) % SYMBOLS.length : v)), checked: false }));
  const wireColor = solved ? TPAL.ok : TPAL.ink;

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Pasa el montaje a esquema</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Arriba tienes un montaje real. Completa su esquema: pon en cada hueco el símbolo que corresponde, recorriendo el camino desde el polo +.</p>
          <p className="nb-caption">Pulsa un hueco para cambiar su símbolo.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: esquema de un montaje con pila, interruptor, bombilla y motor">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="TRADUCCIÓN DE MONTAJE REAL A ESQUEMA" />

            <RealBoard id={id} spinning={solved} angle={t * 6} />

            {/* Esquema ortogonal inferior */}
            <rect x={22} y={146} width={436} height={156} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
            <CurrentFlow
              points={[
                [76, 224],
                [76, 174],
                [404, 174],
                [404, 276],
                [76, 276],
                [76, 224],
              ]}
              active={solved}
              phase={t}
              color={wireColor}
            />
            <TechBattery x={76} y={224} />
            <Slot k={0} x={176} y={174} value={state.slots[0]} phase={t} onNext={() => next(0)} />
            <Slot k={1} x={312} y={174} value={state.slots[1]} phase={t} onNext={() => next(1)} />
            <Slot k={2} x={240} y={276} value={state.slots[2]} phase={t} onNext={() => next(2)} />
            <text x={176} y={208} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.muted}>
              1
            </text>
            <text x={312} y={208} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.muted}>
              2
            </text>
            <text x={240} y={250} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.muted}>
              3
            </text>
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L40Simbolos() {
  const [state, setState] = useNotebookState("tec1-40", INITIAL, validate);
  const solved = state.checked && checkSchematic(state.slots).ok;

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
    <Notebook lessonId="tec1-40" title="Símbolos y esquemas eléctricos" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L40Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
