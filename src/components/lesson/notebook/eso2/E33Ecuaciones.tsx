"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback } from "../derivadas-1bach/shared";

const SOBRE_SRC = "/lesson/notebook/ecuaciones-2eso/sobre-x.png";
const PESA_SRC = "/lesson/notebook/ecuaciones-2eso/pesa.png";
const GLOBO_SRC = "/lesson/notebook/ecuaciones-2eso/globo.png";

function SobreFallback({ x, y, color = C.point }: { x: number; y: number; color?: string }) {
  return (
    <g>
      <rect x={x - 13} y={y - 11} width={26} height={22} rx={3} fill={`${color}26`} stroke={color} strokeWidth={1.7} />
      <path d={`M${x - 13},${y - 10} L${x},${y + 1} L${x + 13},${y - 10}`} fill="none" stroke={color} strokeWidth={1.4} />
    </g>
  );
}

function PesaFallback({ x, y, color = C.secant }: { x: number; y: number; color?: string }) {
  return (
    <g>
      <path d={`M${x - 6},${y - 5} H${x + 6} L${x + 7},${y + 7} H${x - 7} Z`} fill={`${color}44`} stroke={color} strokeWidth={1.5} />
      <circle cx={x} cy={y - 7} r={2.3} fill="none" stroke={color} strokeWidth={1.3} />
    </g>
  );
}

function GloboFallback({ x, y }: { x: number; y: number }) {
  return <ellipse cx={x} cy={y} rx={6.5} ry={8.5} fill={`${C.derivative}38`} stroke={C.derivative} strokeWidth={1.5} />;
}

/**
 * Contenido de un plato: `x` sobres (la incógnita), `u` pesas de 1, `g` globos
 * (cada uno resta 1) y `pieces` trozos de sobre (x/3). Los `fade*` últimos de
 * cada clase se dibujan tenues (se quitan en ese paso) y los `new*` últimos,
 * resaltados (se añaden en ese paso).
 */
export type PanContent = {
  x?: number;
  u?: number;
  g?: number;
  pieces?: number;
  label?: string;
  color?: string;
  fadeX?: number;
  fadeU?: number;
  newU?: number;
  newPieces?: number;
};

const BOX_STEP = 30;
const PESA_STEP = 17;
const PESA_COLS = 4;
const GHOST = 0.2;

/**
 * Balanza de dos platos para las lecciones de ecuaciones de 2.º ESO. `tilt`
 * entre −1 y 1: positivo baja el plato derecho.
 */
export function EquationScale({ left, right, tilt = 0, cx = 240, cy = 70 }: { left: PanContent; right: PanContent; tilt?: number; cx?: number; cy?: number }) {
  const arm = 152;
  const r2 = (v: number) => Math.round(v * 100) / 100;
  const angle = (Math.max(-1, Math.min(1, tilt)) * 10 * Math.PI) / 180;
  const lx = r2(cx - arm * Math.cos(angle));
  const ly = r2(cy - arm * Math.sin(angle));
  const rx = r2(cx + arm * Math.cos(angle));
  const ry = r2(cy + arm * Math.sin(angle));
  const balanced = Math.abs(tilt) < 1e-9;

  const drawPan = (px: number, py: number, pan: PanContent) => {
    const base = py + 114;
    const nx = pan.x ?? 0;
    const nu = pan.u ?? 0;
    const ng = pan.g ?? 0;
    const np = pan.pieces ?? 0;
    const color = pan.color ?? C.point;
    const boxesW = nx * BOX_STEP;
    const piecesW = np * 16;
    const pesasW = nu > 0 ? Math.min(nu, PESA_COLS) * PESA_STEP : 0;
    const groups = [boxesW, piecesW, pesasW].filter((w) => w > 0);
    const totalW = groups.reduce((a, b) => a + b, 0) + Math.max(0, groups.length - 1) * 6;
    const startX = px - totalW / 2;
    const piecesX = startX + boxesW + (boxesW > 0 ? 6 : 0);
    const pesasX = piecesX + piecesW + (piecesW > 0 ? 6 : 0);

    return (
      <g pointerEvents="none">
        <line x1={px} y1={py} x2={px - 78} y2={base} stroke={C.muted} strokeWidth={1.2} />
        <line x1={px} y1={py} x2={px + 78} y2={base} stroke={C.muted} strokeWidth={1.2} />

        {Array.from({ length: ng }, (_, i) => {
          const row = Math.floor(i / 3);
          const inRow = Math.min(3, ng - row * 3);
          const gx = px + ((i % 3) - (inRow - 1) / 2) * 15 + row * 7;
          const gy = base - 56 - row * 19;
          return (
            <g key={`g-${i}`}>
              <line x1={gx} y1={gy + 8} x2={gx} y2={base - 27} stroke={C.derivative} strokeWidth={0.9} />
              <Sketch src={GLOBO_SRC} x={gx} y={gy} w={14} h={18} fallback={<GloboFallback x={gx} y={gy} />} />
            </g>
          );
        })}

        {Array.from({ length: nx }, (_, i) => {
          const sx = startX + i * BOX_STEP + BOX_STEP / 2;
          const sy = base - 13;
          const ghost = i >= nx - (pan.fadeX ?? 0);
          return (
            <g key={`x-${i}`} opacity={ghost ? GHOST : 1}>
              <Sketch src={SOBRE_SRC} x={sx} y={sy} w={26} h={22} fallback={<SobreFallback x={sx} y={sy} color={color} />} />
              <text x={sx} y={sy - 15} textAnchor="middle" fontSize={11} fontWeight={700} fill={color}>
                {pan.label ?? "x"}
              </text>
            </g>
          );
        })}

        {Array.from({ length: np }, (_, i) => {
          const isNew = i >= np - (pan.newPieces ?? 0);
          const stroke = isNew ? C.tangent : color;
          return (
            <rect
              key={`p-${i}`}
              x={piecesX + i * 16 + 2}
              y={base - 25}
              width={12}
              height={23}
              rx={2}
              fill={`${stroke}26`}
              stroke={stroke}
              strokeWidth={1.5}
              strokeDasharray="3 2"
            />
          );
        })}

        {Array.from({ length: nu }, (_, i) => {
          const wx = pesasX + (i % PESA_COLS) * PESA_STEP + PESA_STEP / 2;
          const wy = base - 9 - Math.floor(i / PESA_COLS) * PESA_STEP;
          const ghost = i >= nu - (pan.fadeU ?? 0);
          const isNew = i >= nu - (pan.newU ?? 0);
          return (
            <g key={`u-${i}`} opacity={ghost ? GHOST : 1}>
              {isNew ? (
                <PesaFallback x={wx} y={wy} color={C.tangent} />
              ) : (
                <Sketch src={PESA_SRC} x={wx} y={wy} w={16} h={16} fallback={<PesaFallback x={wx} y={wy} />} />
              )}
            </g>
          );
        })}

        <path d={`M${px - 78},${base} Q${px},${base + 18} ${px + 78},${base} Z`} fill="#264e821c" stroke={C.ink} strokeWidth={1.5} />
      </g>
    );
  };

  return (
    <g pointerEvents="none">
      <path d={`M${cx},${cy} L${cx - 24},${cy + 200} H${cx + 24} Z`} fill="#264e8218" stroke={C.ink} strokeWidth={1.5} />
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={balanced ? C.tangent : C.ink} strokeWidth={5} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={6} fill={C.ink} />
      {drawPan(lx, ly, left)}
      {drawPan(rx, ry, right)}
    </g>
  );
}

/* ---------- Reto: 3x − 4 = 8 haciendo lo mismo en los dos platos ---------- */

export type Pan = { x: number; u: number; g: number };
export type BalanceSnap = { l: Pan; r: Pan };
type State = BalanceSnap & { history: BalanceSnap[]; wrong: string | null; checked: boolean };

export const START_33: BalanceSnap = { l: { x: 3, u: 0, g: 4 }, r: { x: 0, u: 8, g: 0 } };
const INITIAL: State = { ...START_33, history: [], wrong: null, checked: false };
const MAX_PESAS = 12;

const validPan = (raw: unknown): Pan | null => {
  if (!raw || typeof raw !== "object") return null;
  const o = raw as Partial<Pan>;
  const ok = (v: unknown, hi: number): v is number => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= hi;
  return ok(o.x, 3) && ok(o.u, MAX_PESAS) && ok(o.g, 4) ? { x: o.x, u: o.u, g: o.g } : null;
};

const validSnap = (raw: unknown): BalanceSnap | null => {
  if (!raw || typeof raw !== "object") return null;
  const o = raw as Partial<BalanceSnap>;
  const l = validPan(o.l);
  const r = validPan(o.r);
  return l && r ? { l, r } : null;
};

/** Acepta también el estado antiguo ({ x, checked }): vuelve al principio. */
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const snap = validSnap(s) ?? START_33;
  const history = Array.isArray(s.history) ? s.history.map(validSnap).filter((h): h is BalanceSnap => h !== null).slice(-12) : [];
  return {
    ...snap,
    history,
    wrong: typeof s.wrong === "string" ? s.wrong : null,
    checked: s.checked === true,
  };
};

const sideText = (p: Pan) => {
  let out = p.x > 0 ? (p.x === 1 ? "x" : `${p.x}x`) : "";
  if (p.u > 0) out = out ? `${out} + ${p.u}` : String(p.u);
  if (p.g > 0) out = out ? `${out} − ${p.g}` : `−${p.g}`;
  return out || "0";
};
export const balanceEqText = (s: BalanceSnap) => `${sideText(s.l)} = ${sideText(s.r)}`;
const balanceEqTex = (s: BalanceSnap) => balanceEqText(s).replace(/−/g, "-");

type Op = "put" | "take" | "share";

/** Aplica la misma operación a los dos platos, o explica por qué no se puede. */
export function applyBalanceOp(s: BalanceSnap, op: Op): { snap: BalanceSnap } | { error: string } {
  if (op === "put") {
    const put = (p: Pan): Pan => (p.g > 0 ? { ...p, g: p.g - 1 } : { ...p, u: p.u + 1 });
    const next = { l: put(s.l), r: put(s.r) };
    if (next.l.u > MAX_PESAS || next.r.u > MAX_PESAS) return { error: "En los platos no caben más pesas." };
    return { snap: next };
  }
  if (op === "take") {
    if (s.l.u < 1 || s.r.u < 1) return { error: "Para quitar una pesa de cada plato, los dos platos tienen que tener pesas." };
    return { snap: { l: { ...s.l, u: s.l.u - 1 }, r: { ...s.r, u: s.r.u - 1 } } };
  }
  const k = s.l.x;
  if (k < 2) return { error: "Ya hay un solo sobre: no hay nada que repartir." };
  if (s.l.g > 0) return { error: "Los globos tiran de los sobres: anúlalos antes de repartir." };
  if (s.l.u > 0) return { error: "Quita antes las pesas que acompañan a los sobres." };
  if (s.r.u % k !== 0) return { error: `${s.r.u} pesas no se pueden repartir en ${k} grupos iguales.` };
  return { snap: { l: { x: 1, u: 0, g: 0 }, r: { x: 0, u: s.r.u / k, g: 0 } } };
}

/** Validador puro del reto 3x − 4 = 8: hay que dejar un sobre solo en un plato. */
export function checkEquationBalance(s: BalanceSnap) {
  const eq = balanceEqText(s);
  if (s.l.g > 0) {
    return {
      ok: false,
      message: `Aún hay ${s.l.g} ${s.l.g === 1 ? "globo" : "globos"} tirando de los sobres (${eq}). Pon pesas en los dos platos hasta anularlos.`,
    };
  }
  if (s.l.u > 0) {
    return {
      ok: false,
      message: `Junto a los sobres sobran ${s.l.u} ${s.l.u === 1 ? "pesa" : "pesas"} (${eq}). Quita las mismas pesas de los dos platos.`,
    };
  }
  if (s.l.x > 1) {
    return {
      ok: false,
      message: `Tienes ${eq}: ${s.l.x} sobres pesan ${s.r.u}. Reparte los dos platos en ${s.l.x} grupos iguales.`,
    };
  }
  if (s.l.x !== 1 || s.r.u !== 4) {
    return { ok: false, message: `Tienes ${eq}: el sobre no ha quedado solo frente a sus pesas. Empieza de nuevo.` };
  }
  return {
    ok: true,
    message: "Conseguido: x = 4. Comprobación en la ecuación de partida: 3 · 4 − 4 = 12 − 4 = 8.",
  };
}

export default function E33Ecuaciones() {
  const [state, setState] = useNotebookState("n2e-33", INITIAL, validate);
  const snap: BalanceSnap = { l: state.l, r: state.r };
  const result = state.checked ? checkEquationBalance(snap) : null;
  const solved = result?.ok === true;

  const act = (op: Op) =>
    setState((s) => {
      const r = applyBalanceOp({ l: s.l, r: s.r }, op);
      if ("error" in r) return { ...s, wrong: r.error, checked: false };
      return { ...r.snap, history: [...s.history, { l: s.l, r: s.r }].slice(-12), wrong: null, checked: false };
    });

  const pages: NotebookPage[] = [
    {
      title: "Ecuación e identidad",
      beats: 3,
      tutor: {
        say: ["Una ecuación solo se cumple para algunos valores de x, sus soluciones; una identidad se cumple para todos."],
        doubts: [
          {
            id: "diferencia",
            label: "¿Cómo distingo una identidad de una ecuación?",
            message: "Al reducir los dos miembros de una identidad queda lo mismo a los dos lados (3x = 3x). En una ecuación no.",
          },
        ],
      },
    },
    {
      title: "La balanza y las operaciones",
      beats: 4,
      tutor: {
        say: ["Si haces exactamente lo mismo en los dos platos, la balanza sigue equilibrada."],
        doubts: [
          {
            id: "globos",
            label: "¿Por qué restar se dibuja con globos?",
            message: "Cada globo tira hacia arriba con fuerza 1: resta 1 al peso del plato. Una pesa junto a un globo se anulan.",
          },
        ],
      },
    },
    {
      title: "Comprobar una solución",
      beats: 2,
      tutor: {
        say: ["Sustituye el número en los dos miembros: es solución si los dos dan lo mismo."],
        doubts: [
          {
            id: "sustituir",
            label: "¿En qué lado sustituyo si hay x en ambos?",
            message: "En los dos miembros, por separado. Si los resultados coinciden, la balanza queda equilibrada.",
          },
        ],
      },
    },
    {
      title: "Reto: equilibra 3x − 4 = 8",
      done: solved,
      tutor: {
        say: ["Haz la misma operación en los dos platos hasta que quede un sobre solo."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Primero anula los 4 globos poniendo pesas en los dos platos. Después reparte en tantos grupos como sobres haya.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook lessonId="n2e-33" title="Ecuaciones" level="2.º de ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const boxValue = beat === 0 ? 1 : 2;
          return (
            <>
              <PageHeading eyebrow="Explicar · igualdad con letras">Ecuación e identidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una <strong>ecuación</strong> es una igualdad con letras que solo se cumple para algunos valores: sus <strong>soluciones</strong>.
                  </p>
                  <Formula tex="x + 3 = 5" />
                  <Reveal at={0} beat={beat}>
                    <Note tone="red">Si x = 1: 1 + 3 = 4, y 4 ≠ 5.</Note>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">Si x = 2: 2 + 3 = 5. La solución es x = 2.</Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Una <strong>identidad</strong> se cumple con cualquier valor:
                    </p>
                    <Formula tex="2x + x = 3x" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Balanza de x + 3 = 5 y de la identidad 2x + x = 3x">
                    {beat < 2 ? (
                      <EquationScale
                        left={{ x: 1, u: 3, label: es(boxValue), color: beat === 0 ? C.derivative : C.tangent }}
                        right={{ u: 5 }}
                        tilt={(5 - (boxValue + 3)) / 4}
                      />
                    ) : (
                      <EquationScale left={{ x: 3 }} right={{ x: 3 }} tilt={0} />
                    )}
                  </svg>
                  <p className="nb-caption">
                    {beat === 0
                      ? "Con sobres de 1, el plato izquierdo pesa menos."
                      : beat === 1
                        ? "Con sobres de 2, la balanza se equilibra."
                        : "Tres sobres frente a tres sobres: pesen lo que pesen, hay equilibrio."}
                  </p>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const scenes: [PanContent, PanContent][] = [
            [
              { x: 1, u: 4, fadeU: 4 },
              { u: 7, fadeU: 4 },
            ],
            [
              { x: 1, g: 2, u: 2, newU: 2 },
              { u: 8, newU: 2 },
            ],
            [
              { x: 3, fadeX: 2 },
              { u: 12, fadeU: 8 },
            ],
            [
              { pieces: 3, newPieces: 2 },
              { u: 15, newU: 10 },
            ],
          ];
          const [left, right] = scenes[Math.min(beat, 3)]!;
          const steps: [string, string][] = [
            [String.raw`x + 4 = 7 \;\to\; x = 7 - 4 = 3`, "Se quitan 4 pesas de cada plato."],
            [String.raw`x - 2 = 6 \;\to\; x = 6 + 2 = 8`, "Se ponen 2 pesas en cada plato: anulan los 2 globos."],
            [String.raw`3x = 12 \;\to\; x = 12 : 3 = 4`, "Se reparte cada plato en 3 grupos iguales."],
            [String.raw`\dfrac{x}{3} = 5 \;\to\; x = 3 \cdot 5 = 15`, "Un trozo de sobre pesa 5: se triplica cada plato."],
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · lo mismo en los dos miembros">La balanza y las operaciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si sumas, restas, multiplicas o divides <strong>lo mismo en los dos miembros</strong>, la igualdad se mantiene.
                  </p>
                  {steps.map(([tex, why], i) => (
                    <Reveal key={i} at={i} beat={beat}>
                      <div className="nb-step" data-current={i === beat || undefined}>
                        <Formula tex={tex} />
                        <p className="nb-caption">{why}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Balanza: la misma operación en los dos platos">
                    <EquationScale left={left} right={right} tilt={0} />
                  </svg>
                  <p className="nb-caption">Lo tenue es lo que se quita; lo verde, lo que se añade.</p>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const testX = beat === 0 ? 2 : 4;
          const leftVal = 2 * testX + 3;
          const rightVal = testX + 7;
          const color = beat >= 1 ? C.tangent : C.derivative;
          return (
            <>
              <PageHeading eyebrow="Explicar · sustituir en los dos miembros">Comprobar una solución</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Los lados del igual son el <strong>primer miembro</strong> y el <strong>segundo miembro</strong>. Para comprobar un valor, se sustituye en los dos:
                  </p>
                  <Formula tex="2x + 3 = x + 7" />
                  <Reveal at={0} beat={beat}>
                    <Note tone="red">Si x = 2: 2 · 2 + 3 = 7, pero 2 + 7 = 9. No es solución.</Note>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">Si x = 4: 2 · 4 + 3 = 11 y 4 + 7 = 11. Es solución.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comprobación en la balanza de 2x + 3 = x + 7">
                    <EquationScale left={{ x: 2, u: 3, label: es(testX), color }} right={{ x: 1, u: 7, label: es(testX), color }} tilt={(rightVal - leftVal) / 4} />
                    <text x={88} y={300} textAnchor="middle" fontSize={14} fill={C.ink}>
                      1.º miembro: {es(leftVal)}
                    </text>
                    <text x={392} y={300} textAnchor="middle" fontSize={14} fill={C.ink}>
                      2.º miembro: {es(rightVal)}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const boxColor = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Equilibra 3x − 4 = 8</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Tres sobres <strong>x</strong> y cuatro globos (−4) equilibran ocho pesas. Deja <strong>un sobre solo</strong> en su plato haciendo siempre lo mismo en los dos platos.
                </p>
                <div className="nb-controls" data-notebook-interactive="true" style={{ flexDirection: "column", alignItems: "flex-start" }}>
                  <button type="button" onClick={() => act("put")} disabled={solved}>
                    Poner una pesa en cada plato
                  </button>
                  <button type="button" onClick={() => act("take")} disabled={solved}>
                    Quitar una pesa de cada plato
                  </button>
                  <button type="button" onClick={() => act("share")} disabled={solved}>
                    Repartir en grupos iguales
                  </button>
                  <div style={{ display: "flex", gap: "0.5em", flexWrap: "wrap" }}>
                    <button type="button" onClick={() => setState((s) => ({ ...s, checked: true, wrong: null }))}>
                      Comprobar construcción
                    </button>
                    {state.history.length > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          setState((s) => {
                            const prev = s.history[s.history.length - 1];
                            if (!prev) return s;
                            return { ...prev, history: s.history.slice(0, -1), wrong: null, checked: false };
                          })
                        }
                      >
                        Deshacer
                      </button>
                    )}
                  </div>
                </div>
                {state.wrong && <Note tone="red">{state.wrong}</Note>}
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: balanza de 3x − 4 = 8">
                  <EquationScale left={{ ...state.l, color: boxColor }} right={state.r} tilt={0} />
                </svg>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.2em 1.2em", fontSize: "0.9em", color: C.muted }}>
                  <Formula tex={balanceEqTex(START_33)} />
                  {[...state.history.slice(1), ...(state.history.length > 0 ? [snap] : [])].map((h, i) => (
                    <Formula key={i} tex={`\\to\\ ${balanceEqTex(h)}`} />
                  ))}
                </div>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
