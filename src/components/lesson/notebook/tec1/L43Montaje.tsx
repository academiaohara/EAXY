"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Battery, Lamp, Wire } from "../fq3/circuito";
import { Card, Link } from "./piezas";
import { Dot, Switch } from "./circuitos";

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
    fn();
  }
};

export default function L43Montaje() {
  const [state, setState] = useNotebookState("tec1-43", INITIAL, validate);
  const result = state.checked ? checkBoard(state.wires) : null;
  const solved = result?.ok === true;
  const now = simulate(state.wires, state.closed);
  const toggleWire = (k: number) => setState((s) => ({ ...s, wires: s.wires.map((w, i) => (i === k ? !w : w)), checked: false }));
  const toggleSwitch = () => setState((s) => ({ ...s, closed: !s.closed }));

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
    <Notebook lessonId="tec1-43" title="Montaje de circuitos sencillos" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · diseñar, montar, comprobar">Del esquema al montaje</PageHeading>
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
                    <Card x={240} y={60} w={240} h={50} label="esquema" sub="qué piezas y cómo se unen" color={C.curve} />
                    {beat >= 1 && <Link x1={240} y1={88} x2={240} y2={128} />}
                    {beat >= 1 && <Card x={240} y={158} w={240} h={50} label="montaje" sub="desde la pila, interruptor abierto" color={C.secant} />}
                    {beat >= 2 && <Link x1={240} y1={186} x2={240} y2={226} />}
                    {beat >= 2 && <Card x={240} y={256} w={240} h={50} label="prueba" sub="cerrar y revisar si falla" color={C.tangent} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · falta camino o sobra camino">Abierto o en cortocircuito</PageHeading>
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
                    <Wire points={[[60, 150], [60, 80], [150, 80]]} />
                    <Wire points={[[170, 74], [210, 80], [210, 137]]} />
                    <Wire points={[[210, 163], [210, 220], [60, 220], [60, 150]]} />
                    <Battery x={60} y={150} />
                    <Lamp x={210} y={150} />
                    <text x={135} y={262} textAnchor="middle" fontSize={12} fill={C.muted}>
                      abierto: cable suelto
                    </text>
                    {beat >= 1 && <Wire points={[[290, 150], [290, 80], [440, 80], [440, 137]]} />}
                    {beat >= 1 && <Wire points={[[440, 163], [440, 220], [290, 220], [290, 150]]} />}
                    {beat >= 1 && <Wire points={[[290, 110], [370, 110], [370, 190], [290, 190]]} color={C.derivative} />}
                    {beat >= 1 && <Battery x={290} y={150} />}
                    {beat >= 1 && <Lamp x={440} y={150} />}
                    {beat >= 1 && (
                      <text x={365} y={262} textAnchor="middle" fontSize={12} fill={C.derivative}>
                        cortocircuito: cable caliente
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Conecta los bornes</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Tienes una pila, un interruptor y una lámpara. Elige qué cables poner para que la lámpara luzca solo con el interruptor cerrado y sin ningún cortocircuito.</p>
                <p className="nb-caption">Pulsa un cable para ponerlo o quitarlo. Pulsa el interruptor para abrirlo o cerrarlo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: cables entre los bornes de una pila, un interruptor y una lámpara">
                  {WIRES.map((w, k) => {
                    const on = state.wires[k];
                    const color = on ? (now.short ? C.derivative : solved ? C.tangent : C.ink) : `${C.muted}88`;
                    const pts = w.points.map(([x, y]) => `${x},${y}`).join(" ");
                    return (
                      <g key={w.name} role="button" tabIndex={0} aria-label={`cable ${w.name}: ${on ? "puesto" : "quitado"}`} onClick={() => toggleWire(k)} onKeyDown={onKey(() => toggleWire(k))} style={{ cursor: "pointer" }}>
                        <polyline points={pts} fill="none" stroke="transparent" strokeWidth={14} />
                        <polyline points={pts} fill="none" stroke={color} strokeWidth={on ? 2.4 : 1.6} strokeDasharray={on ? undefined : "5 4"} />
                      </g>
                    );
                  })}
                  <line x1={80} x2={80} y1={128} y2={154} stroke={C.ink} strokeWidth={2} />
                  <line x1={80} x2={80} y1={186} y2={212} stroke={C.ink} strokeWidth={2} />
                  <Battery x={80} y={170} />
                  <Dot x={80} y={128} />
                  <Dot x={80} y={212} />
                  <text x={96} y={124} fontSize={12} fill={C.ink}>
                    +
                  </text>
                  <text x={96} y={226} fontSize={12} fill={C.ink}>
                    −
                  </text>
                  <g role="button" tabIndex={0} aria-label={`interruptor: ${state.closed ? "cerrado" : "abierto"}`} onClick={toggleSwitch} onKeyDown={onKey(toggleSwitch)} style={{ cursor: "pointer" }}>
                    <rect x={212} y={44} width={56} height={36} fill="transparent" />
                    <line x1={216} x2={226} y1={70} y2={70} stroke={C.ink} strokeWidth={2} />
                    <line x1={254} x2={264} y1={70} y2={70} stroke={C.ink} strokeWidth={2} />
                    <Switch x={240} y={70} closed={state.closed} />
                    <Dot x={216} y={70} />
                    <Dot x={264} y={70} />
                  </g>
                  <line x1={400} x2={400} y1={132} y2={157} stroke={C.ink} strokeWidth={2} />
                  <line x1={400} x2={400} y1={183} y2={208} stroke={C.ink} strokeWidth={2} />
                  <Lamp x={400} y={170} glow={now.lit ? 0.9 : 0} />
                  <Dot x={400} y={132} />
                  <Dot x={400} y={208} />
                  {now.short && (
                    <text x={240} y={300} textAnchor="middle" fontSize={12} fill={C.derivative}>
                      ¡cortocircuito!
                    </text>
                  )}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
