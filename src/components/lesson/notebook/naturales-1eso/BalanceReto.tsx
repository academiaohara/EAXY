"use client";

import { Formula, Note } from "../primitives";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { applyOp, eqText, removePiece, Scale, solvedValue, tiltFor, type Eq, type Op, type PanId, type Piece, type Side } from "./balanza";

/** Un plato con la x sustituida: 4 · 3 + 1. */
const subst = (side: Side, v: number) =>
  [side.x ? (side.x === 1 ? String(v) : `${side.x} · ${v}`) : "", side.u || !side.x ? String(side.u) : ""].filter(Boolean).join(" + ");

export type BalanceState = { eq: Eq; steps: string[]; wrong: string | null; history?: Eq[] };

const okCount = (v: unknown) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= 40;
const isEq = (e: unknown): e is Eq => {
  const q = e as Eq | undefined;
  return !!q && okCount(q.l?.x) && okCount(q.l?.u) && okCount(q.r?.x) && okCount(q.r?.u);
};

/** Valida un estado de balanza guardado (acepta también los de antes, sin `history`). */
export function validBalance(raw: unknown, start: Eq): BalanceState {
  const s = (raw ?? {}) as Partial<BalanceState>;
  return {
    eq: isEq(s.eq) ? s.eq : start,
    steps: Array.isArray(s.steps) ? s.steps.filter((t): t is string => typeof t === "string").slice(0, 12) : [],
    wrong: typeof s.wrong === "string" ? s.wrong : null,
    history: Array.isArray(s.history) ? s.history.filter(isEq).slice(-40) : [],
  };
}

/** Una sola pesa de diferencia ya inclina la balanza de forma visible. */
const visibleTilt = (t: number) => (t === 0 ? 0 : Math.sign(t) * Math.min(1, 0.45 + Math.abs(t)));

/** Pesos de los dos platos si cada caja vale `x`. */
const weights = (e: Eq, x: number) => [e.l.x * x + e.l.u, e.r.x * x + e.r.u] as const;

/**
 * Reto de la balanza: el alumno quita cajas y pesas arrastrándolas fuera del
 * plato. Si no hace lo mismo en los dos platos, la balanza se inclina. Cuando
 * está equilibrada puede repartir en grupos iguales. Se consigue al dejar una
 * caja sola con la balanza equilibrada.
 */
export function BalanceReto({
  start,
  state,
  setState,
  ops,
  answer,
}: {
  start: Eq;
  state: BalanceState;
  setState: (next: BalanceState) => void;
  /** Solo `divide` añade un botón; quitar cajas y pesas se hace en el dibujo. */
  ops: Op[];
  answer: number;
}) {
  const [wl, wr] = weights(state.eq, answer);
  const balanced = wl === wr;
  const solved = balanced && solvedValue(state.eq) === answer;
  const history = state.history ?? [];
  const result = solved
    ? {
        ok: true,
        message: `Conseguido: x = ${answer}. Comprobación: ${subst(start.l, answer)} = ${start.l.x * answer + start.l.u} y ${subst(start.r, answer)} = ${start.r.x * answer + start.r.u}.`,
      }
    : state.wrong
      ? { ok: false, message: state.wrong }
      : null;

  const commit = (eq: Eq) => {
    const [l, r] = weights(eq, answer);
    setState({ eq, steps: l === r ? [...state.steps, eqText(eq)] : state.steps, wrong: null, history: [...history, state.eq] });
  };
  const take = (side: PanId, piece: Piece) => {
    if (solved) return;
    commit(removePiece(state.eq, side, piece));
  };
  const divide = () => {
    if (!balanced) {
      setState({ ...state, wrong: "La balanza está inclinada: antes de repartir, quita del otro plato lo mismo que has quitado." });
      return;
    }
    const r = applyOp(state.eq, "divide");
    if ("error" in r) setState({ ...state, wrong: r.error });
    else commit(r.eq);
  };
  const undo = () => {
    const prev = history[history.length - 1];
    if (!prev) return;
    const [l, r] = weights(state.eq, answer);
    setState({ eq: prev, steps: l === r ? state.steps.slice(0, -1) : state.steps, wrong: null, history: history.slice(0, -1) });
  };

  return (
    <div className="nb-columns">
      <div>
        <p className="nb-lead">
          Deja una caja sola en un plato. Arrastra fuera del plato (o pulsa) una caja o una pesa para quitarla. Si la balanza se inclina, quita lo mismo del otro plato.
        </p>
        {!balanced && !solved && <Note tone="red">La balanza se ha inclinado: los dos platos ya no pesan lo mismo.</Note>}
        <div className="nb-controls" data-notebook-interactive style={{ flexDirection: "column", alignItems: "flex-start" }}>
          {ops.includes("divide") && (
            <button type="button" disabled={solved} onClick={divide}>
              Repartir en grupos iguales
            </button>
          )}
          {history.length > 0 && !solved && (
            <button type="button" onClick={undo}>
              Deshacer
            </button>
          )}
          {history.length > 0 && (
            <button type="button" onClick={() => setState({ eq: start, steps: [], wrong: null, history: [] })}>
              Empezar de nuevo
            </button>
          )}
        </div>
        <Feedback result={result} />
      </div>
      <div>
        <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: balanza; arrastra las piezas fuera de los platos para quitarlas" data-notebook-interactive="true">
          <Scale eq={state.eq} tilt={visibleTilt(tiltFor(state.eq, answer))} boxColor={solved ? C.tangent : C.point} onPiece={solved ? undefined : take} />
        </svg>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.2em 1.2em", fontSize: "0.9em", color: C.muted }}>
          <Formula tex={eqText(start)} />
          {state.steps.map((t, i) => (
            <Formula key={i} tex={`\\to\\ ${t}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
