"use client";

import type { Dispatch, KeyboardEvent, SetStateAction } from "react";
import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Badge, CadBackdrop, ForceArrow, IsoBlock, TPAL, TecDefs, ToggleChip, q, useTecId } from "./dibujo-tec";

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

/** Caja 2.5D de una variable en memoria. */
function VarBox({
  x,
  y,
  name,
  value,
  color = TPAL.blueprint,
  w = 88,
  h = 44,
}: {
  x: number;
  y: number;
  name: string;
  value: string;
  color?: string;
  w?: number;
  h?: number;
}) {
  return (
    <g>
      {name && (
        <text x={q(x)} y={q(y - h / 2 - 10)} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={color}>
          {name}
        </text>
      )}
      <IsoBlock
        x={q(x - w / 2)}
        y={q(y - h / 2)}
        w={w}
        h={h}
        dx={5}
        dy={-4}
        frontFill="#ffffff"
        topFill={TPAL.steelLight}
        sideFill={TPAL.steelMid}
        stroke={color}
      />
      <rect x={q(x - w / 2 + 2)} y={q(y - h / 2 + 2)} width={q(w - 4)} height={q(h - 4)} rx={3} fill={color} fillOpacity={0.1} />
      <text x={q(x)} y={q(y + 6)} textAnchor="middle" fontSize={17} fontWeight={700} fill={TPAL.ink}>
        {value}
      </text>
    </g>
  );
}

const onKey = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    e.stopPropagation();
    fn();
  }
};

function L48Body({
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
  const [stepPlus, setStepPlus] = useState(0);

  if (page === 0) {
    return (
      <>
        <PageHeading eyebrow="Explicar; nombre, valor y tipo">Cajas con nombre</PageHeading>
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
              <TecDefs id={id} />
              <CadBackdrop id={id} title="REGISTROS DE MEMORIA · NOMBRE, VALOR Y TIPO" />

              <rect x={22} y={46} width={436} height={246} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <VarBox x={96} y={134} name="puntos" value="12" color={TPAL.blueprint} w={94} h={52} />
              <VarBox x={240} y={134} name="jugador" value="«Ana»" color={TPAL.accent} w={94} h={52} />
              <VarBox x={384} y={134} name="hay_pared" value="falso" color={TPAL.ok} w={94} h={52} />

              {beat >= 1 && (
                <g>
                  <Badge x={96} y={224} text="tipo: número" tone="blue" w={104} />
                  <Badge x={240} y={224} text="tipo: texto" tone="accent" w={104} />
                  <Badge x={384} y={224} text="tipo: lógico" tone="ok" w={104} />
                  <text x={240} y={268} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
                    cada caja conserva un único valor actual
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
    const beforeVal = 5 + stepPlus * 10;
    const afterVal = beforeVal + 10;
    return (
      <>
        <PageHeading eyebrow="Explicar; primero la derecha, luego se guarda">Guardar en, no «es igual»</PageHeading>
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
              <TecDefs id={id} />
              <CadBackdrop id={id} title="ASIGNACIÓN · LEER, CALCULAR Y GUARDAR" />

              <rect x={24} y={44} width={432} height={248} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <Badge x={240} y={70} text={beat >= 1 ? "puntos = puntos + 10" : "puntos = 5"} tone={beat >= 1 ? "warn" : "blue"} w={196} />

              {beat === 0 ? (
                <>
                  <VarBox x={240} y={162} name="puntos" value="5" color={TPAL.blueprint} w={104} h={54} />
                  <Badge x={240} y={244} text="después: 5" tone="blue" w={116} />
                </>
              ) : (
                <>
                  <VarBox x={118} y={162} name="antes" value={num(beforeVal)} color={TPAL.muted} w={92} h={52} />
                  <ForceArrow x1={174} y1={162} x2={300} y2={162} color={TPAL.warn} width={2.8} label="+ 10" />
                  <VarBox x={362} y={162} name="después" value={num(afterVal)} color={TPAL.ok} w={92} h={52} />
                  <ToggleChip
                    x={124}
                    y={238}
                    w={232}
                    h={26}
                    label={`Ejecutar +10 otra vez (ahora ${num(afterVal)})`}
                    ariaLabel="Aplicar puntos = puntos + 10 una vez más"
                    active={stepPlus > 0}
                    color={TPAL.warn}
                    onClick={() => setStepPlus((n) => (n + 1) % 3)}
                  />
                </>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkScore(state.order) : null;
  const solved = result?.ok === true;
  const t = trace(state.order);

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ordena el marcador</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">El programa empieza con «puntos = 0». Ordena las tres líneas siguientes para que puntos acabe valiendo 16.</p>
          <p className="nb-caption">Pulsa una línea para subirla un puesto; la primera pasa al final.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: orden de tres asignaciones a la variable puntos">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="TRAZA DE VARIABLE · META: puntos = 16" />

            <rect x={28} y={40} width={246} height={36} rx={6} fill={TPAL.panel} stroke={TPAL.panelBorder} />
            <text x={151} y={63} textAnchor="middle" fontSize={13} fontWeight={600} fill={TPAL.ink}>
              puntos = 0
            </text>
            <ForceArrow x1={278} y1={58} x2={326} y2={58} color={TPAL.muted} width={2} />
            <VarBox x={384} y={62} name="puntos" value="0" color={TPAL.muted} w={84} h={38} />

            {state.order.map((line, k) => {
              const y = 104 + k * 66;
              const color = solved ? TPAL.ok : TPAL.blueprint;
              const isFinal = k === 2;
              const boxColor = isFinal ? (t[3] === TARGET ? TPAL.ok : TPAL.warn) : TPAL.blueprint;
              const press = () => setState((s) => ({ order: raise(s.order, k), checked: false }));
              return (
                <g key={line}>
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label={`línea ${k + 2}: ${LINES[line].text}`}
                    data-notebook-interactive="true"
                    onClick={(e) => {
                      e.stopPropagation();
                      press();
                    }}
                    onKeyDown={onKey(press)}
                    style={{ cursor: "pointer" }}
                  >
                    <rect x={28} y={y} width={246} height={38} rx={6} fill="#ffffff" stroke={color} strokeWidth={1.4} />
                    <rect x={28} y={y} width={246} height={38} rx={6} fill={color} fillOpacity={0.1} pointerEvents="none" />
                    <text x={144} y={y + 24} textAnchor="middle" fontSize={13} fontWeight={600} fill={TPAL.ink} pointerEvents="none">
                      {LINES[line].text}
                    </text>
                    <text x={262} y={y + 24} textAnchor="end" fontSize={12} fontWeight={700} fill={color} pointerEvents="none">
                      ↑
                    </text>
                  </g>
                  <ForceArrow x1={278} y1={y + 19} x2={326} y2={y + 19} color={boxColor} width={2} />
                  <VarBox x={384} y={y + 20} name="" value={num(t[k + 1])} color={boxColor} w={84} h={38} />
                </g>
              );
            })}

            <text x={384} y={298} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={TPAL.muted}>
              valor tras cada línea
            </text>
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L48Variables() {
  const [state, setState] = useNotebookState("tec1-48", INITIAL, validate);
  const solved = state.checked && checkScore(state.order).ok;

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
    <Notebook lessonId="tec1-48" title="Variables y datos" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L48Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
