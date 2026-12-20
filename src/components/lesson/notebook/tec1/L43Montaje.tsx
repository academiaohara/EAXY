"use client";

import type { Dispatch, KeyboardEvent, SetStateAction } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { Badge, CadBackdrop, ForceArrow, TPAL, TecDefs, q, useLiveClock, useTecId } from "./dibujo-tec";
import { CurrentFlow, Dot, Switch, TechBattery, TechLamp } from "./circuitos";

/** Tecnología 1.º ESO · 06 Iniciación a la electricidad · 6. Montaje de circuitos sencillos. */

/** Bornes del montaje: polos de la pila, del interruptor y de la lámpara. */
export const NODES = ["+", "−", "s1", "s2", "l1", "l2"] as const;
type Node = (typeof NODES)[number];

/** Cables que se pueden poner. La lámpara no es un cable: une l1 y l2 a través del receptor. */
export const WIRES: { from: Node; to: Node; name: string; points: [number, number][] }[] = [
  { from: "+", to: "s1", name: "+ con el interruptor", points: [[80, 128], [80, 70], [216, 70]] },
  { from: "s2", to: "l1", name: "interruptor con la lámpara", points: [[264, 70], [400, 70], [400, 132]] },
  { from: "l2", to: "−", name: "lámpara con −", points: [[400, 208], [400, 262], [80, 262], [80, 212]] },
  { from: "+", to: "l1", name: "+ con la lámpara", points: [[86, 128], [394, 132]] },
  { from: "s2", to: "−", name: "interruptor con −", points: [[264, 76], [86, 212]] },
  { from: "+", to: "−", name: "+ con −", points: [[76, 128], [36, 128], [36, 212], [76, 212]] },
];

type State = { wires: boolean[]; closed: boolean; checked: boolean };
const INITIAL: State = { wires: WIRES.map(() => false), closed: false, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.wires) && s.wires.length === WIRES.length && s.wires.every((w) => typeof w === "boolean");
  return { wires: ok ? (s.wires as boolean[]) : INITIAL.wires, closed: s.closed === true, checked: s.checked === true };
};

/** Qué pasa con los cables puestos y el interruptor en una posición. */
export function simulate(wires: readonly boolean[], closed: boolean) {
  const parent = new Map<Node, Node>(NODES.map((n) => [n, n]));
  const find = (n: Node): Node => (parent.get(n) === n ? n : find(parent.get(n) as Node));
  const join = (a: Node, b: Node) => parent.set(find(a), find(b));
  WIRES.forEach((w, k) => {
    if (wires[k]) join(w.from, w.to);
  });
  if (closed) join("s1", "s2");
  const short = find("+") === find("−");
  const p = find("+");
  const m = find("−");
  const lit = !short && ((find("l1") === p && find("l2") === m) || (find("l1") === m && find("l2") === p));
  return { short, lit };
}

export function checkBoard(wires: readonly boolean[]) {
  const open = simulate(wires, false);
  const shut = simulate(wires, true);
  if (open.short || shut.short)
    return { ok: false, message: `Cortocircuito: con el interruptor ${open.short ? "abierto" : "cerrado"}, el polo + queda unido al − sin pasar por la lámpara. El cable se calienta y la pila se agota.` };
  if (!shut.lit) return { ok: false, message: "Con el interruptor cerrado, la lámpara no luce: el camino de + a − por la lámpara no está cerrado." };
  if (open.lit) return { ok: false, message: "La lámpara luce aunque el interruptor esté abierto: hay un camino que se salta el interruptor." };
  return { ok: true, message: "Conseguido: + → interruptor → lámpara → −. Con el interruptor abierto no luce, cerrado sí, y nunca hay cortocircuito." };
}

const onKey = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    e.stopPropagation();
    fn();
  }
};

function L43Body({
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
  const t = useLiveClock(true, 1.4);

  if (page === 0) {
    return (
      <>
        <PageHeading eyebrow="Explicar; diseñar, montar, comprobar">Del esquema al montaje</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Primero, el esquema: qué componentes hacen falta y cómo se unen.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Después, el montaje: se empieza por la pila y se deja el interruptor abierto hasta el final.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Por último, la prueba: se cierra el interruptor. Si no funciona, se revisa conexión por conexión.</p>
              <Note tone="blue">Pelacables, destornillador, cinta aislante y una placa de montaje bastan para casi todo.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres fases: esquema, montaje y prueba">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="MÉTODO DE TALLER · TRES FASES" />

              {/* Fase 1: Esquema */}
              <rect x={30} y={42} width={420} height={74} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
              <rect x={48} y={54} width={78} height={50} rx={5} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} />
              <rect x={62} y={64} width={50} height={30} fill="none" stroke={TPAL.blueprintDark} strokeWidth={1.8} />
              <circle cx={112} cy={79} r={4} fill="#ffffff" stroke={TPAL.blueprintDark} strokeWidth={1.5} />
              <Badge x={200} y={68} text="1. esquema" tone="blue" w={106} />
              <text x={324} y={82} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
                qué piezas y cómo se unen
              </text>

              {/* Fase 2: Montaje */}
              {beat >= 1 && (
                <g>
                  <ForceArrow x1={240} y1={116} x2={240} y2={134} color={TPAL.steelStroke} width={2} />
                  <rect x={30} y={134} width={420} height={74} rx={8} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.3} />
                  <rect x={48} y={146} width={78} height={50} rx={5} fill={TPAL.accentSoft} stroke={TPAL.accent} />
                  <Switch x={87} y={171} closed={false} color={TPAL.accent} />
                  <Badge x={200} y={160} text="2. montaje" tone="accent" w={106} />
                  <text x={326} y={176} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
                    desde la pila, interruptor abierto
                  </text>
                </g>
              )}

              {/* Fase 3: Prueba */}
              {beat >= 2 && (
                <g>
                  <ForceArrow x1={240} y1={208} x2={240} y2={226} color={TPAL.steelStroke} width={2} />
                  <rect x={30} y={226} width={420} height={74} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.3} />
                  <rect x={48} y={238} width={78} height={50} rx={5} fill={TPAL.okSoft} stroke={TPAL.ok} />
                  <TechLamp x={87} y={263} glow={0.9} />
                  <Badge x={200} y={252} text="3. prueba" tone="ok" w={106} />
                  <text x={326} y={268} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
                    cerrar y revisar si falla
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
    const heatJitter = Math.sin(t * 5) * 2.5;
    return (
      <>
        <PageHeading eyebrow="Explicar; falta camino o sobra camino">Abierto o en cortocircuito</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Circuito abierto: el camino está cortado (un cable suelto, el interruptor abierto). No pasa corriente y nada funciona.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Cortocircuito: un cable une los dos polos sin pasar por ningún receptor. La corriente se dispara, el cable se calienta y la lámpara se apaga.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Circuito abierto por un cable suelto y circuito en cortocircuito">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="AVERÍAS TÍPICAS · ABIERTO VS CORTOCIRCUITO" />

              {/* Circuito abierto */}
              <rect x={22} y={44} width={210} height={248} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <CurrentFlow
                points={[
                  [58, 154],
                  [58, 86],
                  [146, 86],
                ]}
                active={false}
              />
              <CurrentFlow
                points={[
                  [172, 74],
                  [206, 86],
                  [206, 141],
                ]}
                active={false}
              />
              <CurrentFlow
                points={[
                  [206, 167],
                  [206, 220],
                  [58, 220],
                  [58, 154],
                ]}
                active={false}
              />
              <Dot x={146} y={86} color={TPAL.warn} />
              <Dot x={172} y={74} color={TPAL.warn} />
              <TechBattery x={58} y={154} />
              <TechLamp x={206} y={154} glow={0} />
              <Badge x={127} y={258} text="abierto: cable suelto" tone="neutral" w={144} />

              {/* Cortocircuito */}
              {beat >= 1 && (
                <g>
                  <rect x={248} y={44} width={210} height={248} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.3} />
                  <CurrentFlow
                    points={[
                      [284, 154],
                      [284, 86],
                      [434, 86],
                      [434, 141],
                    ]}
                    active={false}
                    color={TPAL.muted}
                  />
                  <CurrentFlow
                    points={[
                      [434, 167],
                      [434, 220],
                      [284, 220],
                      [284, 154],
                    ]}
                    active={false}
                    color={TPAL.muted}
                  />
                  {/* Bucle de cortocircuito activo y caliente */}
                  <CurrentFlow
                    points={[
                      [284, 154],
                      [284, 114],
                      [366, 114],
                      [366, 194],
                      [284, 194],
                      [284, 154],
                    ]}
                    active
                    short
                    phase={t}
                    width={3}
                  />
                  {[316, 336, 356].map((hx, idx) => (
                    <path
                      key={hx}
                      d={`M${hx},108 Q${q(hx + heatJitter * (idx % 2 ? 1 : -1))},98 ${hx},88`}
                      fill="none"
                      stroke={TPAL.warn}
                      strokeWidth={1.6}
                      strokeLinecap="round"
                    />
                  ))}
                  <TechBattery x={284} y={154} />
                  <TechLamp x={434} y={154} glow={0} />
                  <Badge x={353} y={258} text="cortocircuito: cable caliente" tone="warn" w={172} />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkBoard(state.wires) : null;
  const solved = result?.ok === true;
  const now = simulate(state.wires, state.closed);
  const toggleWire = (k: number) => setState((s) => ({ ...s, wires: s.wires.map((w, i) => (i === k ? !w : w)), checked: false }));
  const toggleSwitch = () => setState((s) => ({ ...s, closed: !s.closed }));

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Conecta los bornes</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Tienes una pila, un interruptor y una lámpara. Elige qué cables poner para que la lámpara luzca solo con el interruptor cerrado y sin ningún cortocircuito.</p>
          <p className="nb-caption">Pulsa un cable para ponerlo o quitarlo. Pulsa el interruptor para abrirlo o cerrarlo.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: cables entre los bornes de una pila, un interruptor y una lámpara">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="PLACA DE MONTAJE · BORNES Y CABLEADO" />

            <rect x={20} y={38} width={440} height={264} rx={8} fill="#ffffff" stroke={now.short ? TPAL.warn : TPAL.panelBorder} />

            {/* Cables posibles clicables */}
            {WIRES.map((w, k) => {
              const on = state.wires[k];
              const color = on ? (now.short ? TPAL.warn : solved ? TPAL.ok : TPAL.blueprintDark) : TPAL.steelMid;
              const pts = w.points.map(([x, y]) => `${x},${y}`).join(" ");
              const showFlow = on && (now.lit || now.short);
              return (
                <g
                  key={w.name}
                  role="button"
                  tabIndex={0}
                  aria-label={`cable ${w.name}: ${on ? "puesto" : "quitado"}`}
                  data-notebook-interactive="true"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleWire(k);
                  }}
                  onKeyDown={onKey(() => toggleWire(k))}
                  style={{ cursor: "pointer" }}
                >
                  <polyline points={pts} fill="none" stroke="transparent" strokeWidth={16} />
                  {on ? (
                    <CurrentFlow points={w.points} active={showFlow} short={now.short} phase={t} color={color} width={2.6} />
                  ) : (
                    <polyline points={pts} fill="none" stroke={TPAL.steelMid} strokeWidth={1.6} strokeDasharray="5 4" />
                  )}
                </g>
              );
            })}

            {/* Pila y bornes + / − */}
            <line x1={80} x2={80} y1={128} y2={154} stroke={TPAL.ink} strokeWidth={2} />
            <line x1={80} x2={80} y1={186} y2={212} stroke={TPAL.ink} strokeWidth={2} />
            <TechBattery x={80} y={170} />
            <Dot x={80} y={128} color={TPAL.warn} />
            <Dot x={80} y={212} color={TPAL.blueprint} />
            <text x={96} y={124} fontSize={12} fontWeight={700} fill={TPAL.warn}>
              +
            </text>
            <text x={96} y={226} fontSize={12} fontWeight={700} fill={TPAL.blueprint}>
              −
            </text>

            {/* Interruptor */}
            <g
              role="button"
              tabIndex={0}
              aria-label={`interruptor: ${state.closed ? "cerrado" : "abierto"}`}
              data-notebook-interactive="true"
              onClick={(e) => {
                e.stopPropagation();
                toggleSwitch();
              }}
              onKeyDown={onKey(toggleSwitch)}
              style={{ cursor: "pointer" }}
            >
              <rect x={210} y={42} width={60} height={42} rx={6} fill={TPAL.panel} stroke={TPAL.blueprint} strokeDasharray="3 3" />
              <line x1={216} x2={226} y1={70} y2={70} stroke={TPAL.ink} strokeWidth={2} />
              <line x1={254} x2={264} y1={70} y2={70} stroke={TPAL.ink} strokeWidth={2} />
              <Switch x={240} y={70} closed={state.closed} />
              <Dot x={216} y={70} />
              <Dot x={264} y={70} />
            </g>

            {/* Lámpara */}
            <line x1={400} x2={400} y1={132} y2={157} stroke={TPAL.ink} strokeWidth={2} />
            <line x1={400} x2={400} y1={183} y2={208} stroke={TPAL.ink} strokeWidth={2} />
            <TechLamp x={400} y={170} glow={now.lit ? 0.92 : 0} />
            <Dot x={400} y={132} />
            <Dot x={400} y={208} />

            {now.short && <Badge x={240} y={288} text="¡cortocircuito!" tone="warn" w={140} />}
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L43Montaje() {
  const [state, setState] = useNotebookState("tec1-43", INITIAL, validate);
  const solved = state.checked && checkBoard(state.wires).ok;

  const pages: NotebookPage[] = [
    {
      title: "Del esquema al montaje",
      beats: 3,
      tutor: {
        say: ["Un montaje sale bien a la primera si se sigue siempre el mismo orden."],
        doubts: [{ id: "multimetro", label: "¿Para qué sirve el multímetro?", message: "Mide tensión, intensidad y resistencia, y comprueba si un cable está roto por dentro (continuidad)." }],
      },
    },
    {
      title: "Abierto o en cortocircuito",
      beats: 2,
      tutor: {
        say: ["Hay dos fallos típicos: que falte camino o que sobre un camino sin receptor."],
        doubts: [{ id: "corto", label: "¿Por qué es malo un cortocircuito?", message: "Sin receptor que la limite, la corriente se hace muy grande: el cable se calienta y la pila se agota en poco tiempo." }],
      },
    },
    {
      title: "Conecta los bornes",
      done: solved,
      tutor: {
        say: ["Pon y quita cables entre los bornes. Prueba con el interruptor abierto y cerrado."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Recorre el camino desde el +: tiene que pasar por el interruptor y por la lámpara antes de llegar al −, y por nada más." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-43" title="Montaje de circuitos sencillos" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L43Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
