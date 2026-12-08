"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Card } from "./piezas";

/** Tecnología 1.º ESO · 07 Pensamiento computacional · 4. Variables y datos. */

/** Reto: tras «puntos = 0», ordenar tres líneas para que el marcador acabe en 16. Solo vale +10, ·2, −4. */
export const LINES = [
  { text: "puntos = puntos + 10", f: (v: number) => v + 10 },
  { text: "puntos = puntos · 2", f: (v: number) => v * 2 },
  { text: "puntos = puntos − 4", f: (v: number) => v - 4 },
] as const;
export const TARGET = 16;

type State = { order: number[]; checked: boolean };
const INITIAL: State = { order: [1, 2, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.order) && s.order.length === 3 && [0, 1, 2].every((k) => (s.order as number[]).includes(k));
  return { order: ok ? (s.order as number[]) : INITIAL.order, checked: s.checked === true };
};

/** Valor de la variable después de cada línea, empezando en 0. */
export const trace = (order: readonly number[]) => order.reduce<number[]>((acc, k) => [...acc, LINES[k].f(acc[acc.length - 1])], [0]);

export function checkScore(order: readonly number[]) {
  const t = trace(order);
  const end = t[t.length - 1];
  if (end === TARGET) return { ok: true, message: "Conseguido: 0 → 10 → 20 → 16. La misma variable cambia de valor en cada línea." };
  return { ok: false, message: `Con este orden puntos pasa por ${t.map((v) => num(v)).join(" → ")} y acaba en ${num(end)}, no en 16.` };
}

/** Sube la línea k un puesto; la primera pasa al final. */
export const raise = (order: readonly number[], k: number) => {
  if (k === 0) return [...order.slice(1), order[0]];
  return order.map((v, i) => (i === k - 1 ? order[k] : i === k ? order[k - 1] : v));
};

/** Caja de una variable: nombre arriba y valor dentro. */
function VarBox({ x, y, name, value, color = C.curve }: { x: number; y: number; name: string; value: string; color?: string }) {
  return (
    <g>
      <text x={x} y={y - 30} textAnchor="middle" fontSize={12} fill={color}>
        {name}
      </text>
      <path d={`M${x - 40},${y - 22} L${x - 40},${y + 22} L${x + 40},${y + 22} L${x + 40},${y - 22}`} fill={`${color}18`} stroke={color} strokeWidth={2} />
      <text x={x} y={y + 7} textAnchor="middle" fontSize={20} fill={C.ink}>
        {value}
      </text>
    </g>
  );
}

const onKey = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fn();
  }
};

export default function L48Variables() {
  const [state, setState] = useNotebookState("tec1-48", INITIAL, validate);
  const result = state.checked ? checkScore(state.order) : null;
  const solved = result?.ok === true;
  const t = trace(state.order);

  const pages: NotebookPage[] = [
    {
      title: "Cajas con nombre",
      beats: 2,
      tutor: {
        say: ["Una variable es un hueco de la memoria con nombre, donde el programa guarda un dato que puede cambiar."],
        doubts: [{ id: "comillas", label: "¿Por qué el texto va entre comillas?", message: "Para distinguir el texto «puntos» de la variable puntos. Sin comillas, el programa busca una variable." }],
      },
    },
    {
      title: "Guardar en, no «es igual»",
      beats: 2,
      tutor: {
        say: ["En programación, «=» significa «guarda en»: primero se calcula la derecha y luego se guarda a la izquierda."],
        doubts: [{ id: "swap", label: "¿Cómo intercambio dos variables?", message: "Con una tercera: aux = a; a = b; b = aux. Si haces a = b directamente, pierdes el valor de a." }],
      },
    },
    {
      title: "Ordena el marcador",
      done: solved,
      tutor: {
        say: ["Cambia el orden de las tres líneas y mira cómo cambia la caja después de cada una."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "16 es 20 − 4, y 20 es el doble de 10." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-48" title="Variables y datos" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · nombre, valor y tipo">Cajas con nombre</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una variable tiene un nombre (puntos, vidas, jugador) y guarda un valor que puede cambiar mientras el programa se ejecuta.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El valor tiene un tipo: número (12, 3,5), texto («Ana») o lógico (verdadero o falso).</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres variables: un número, un texto y un valor lógico">
                    <VarBox x={100} y={120} name="puntos" value="12" />
                    <VarBox x={240} y={120} name="jugador" value="«Ana»" color={C.secant} />
                    <VarBox x={380} y={120} name="hay_pared" value="falso" color={C.tangent} />
                    {beat >= 1 && <Card x={100} y={220} w={110} h={40} label="número" color={C.curve} />}
                    {beat >= 1 && <Card x={240} y={220} w={110} h={40} label="texto" color={C.secant} />}
                    {beat >= 1 && <Card x={380} y={220} w={110} h={40} label="lógico" color={C.tangent} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · primero la derecha, luego se guarda">Guardar en, no «es igual»</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>«puntos = 5» guarda 5 en la caja puntos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>«puntos = puntos + 10» lee el valor actual (5), le suma 10 y guarda el resultado (15) en la misma caja. El 5 se pierde.</p>
                    <Note tone="blue">En matemáticas «x = x + 10» no tiene solución; en un programa es la forma de sumar puntos.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La variable puntos pasa de 5 a 15">
                    <text x={240} y={60} textAnchor="middle" fontSize={14} fill={C.ink}>
                      {beat >= 1 ? "puntos = puntos + 10" : "puntos = 5"}
                    </text>
                    <VarBox x={beat >= 1 ? 140 : 240} y={170} name="antes" value={beat >= 1 ? "5" : "—"} color={C.muted} />
                    {beat >= 1 && <path d="M190,170 L282,170" stroke={C.derivative} strokeWidth={2} markerEnd="url(#var-arrow)" />}
                    {beat >= 1 && (
                      <text x={236} y={160} textAnchor="middle" fontSize={12} fill={C.derivative}>
                        + 10
                      </text>
                    )}
                    <defs>
                      <marker id="var-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                        <path d="M0,0 L10,5 L0,10 z" fill={C.derivative} />
                      </marker>
                    </defs>
                    {beat >= 1 ? <VarBox x={340} y={170} name="después" value="15" /> : <text x={240} y={250} textAnchor="middle" fontSize={12} fill={C.curve}>después: 5</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Ordena el marcador</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El programa empieza con «puntos = 0». Ordena las tres líneas siguientes para que puntos acabe valiendo 16.</p>
                <p className="nb-caption">Pulsa una línea para subirla un puesto; la primera pasa al final.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: orden de tres asignaciones a la variable puntos">
                  <rect x={30} y={30} width={250} height={36} rx={6} fill={`${C.muted}18`} stroke={C.muted} />
                  <text x={155} y={53} textAnchor="middle" fontSize={13} fill={C.ink}>
                    puntos = 0
                  </text>
                  <VarBox x={380} y={56} name="puntos" value="0" color={C.muted} />
                  {state.order.map((line, k) => {
                    const y = 100 + k * 70;
                    const color = solved ? C.tangent : C.curve;
                    const press = () => setState((s) => ({ order: raise(s.order, k), checked: false }));
                    return (
                      <g key={line}>
                        <g role="button" tabIndex={0} aria-label={`línea ${k + 2}: ${LINES[line].text}`} onClick={press} onKeyDown={onKey(press)} style={{ cursor: "pointer" }}>
                          <rect x={30} y={y} width={250} height={36} rx={6} fill={`${color}18`} stroke={color} />
                          <text x={155} y={y + 23} textAnchor="middle" fontSize={13} fill={C.ink}>
                            {LINES[line].text}
                          </text>
                          <text x={268} y={y + 23} textAnchor="end" fontSize={12} fill={C.muted}>
                            ↑
                          </text>
                        </g>
                        <VarBox x={380} y={y + 26} name="" value={num(t[k + 1])} color={k === 2 ? (t[3] === TARGET ? C.tangent : C.derivative) : C.curve} />
                      </g>
                    );
                  })}
                  <text x={380} y={312} textAnchor="middle" fontSize={11} fill={C.muted}>
                    valor tras cada línea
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
