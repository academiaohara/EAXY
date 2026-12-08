"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { PrimeChips } from "../naturales-1eso/shared";

type Chip = { p: number; gone: boolean };
/** Reto: 14/15 · 25/21, con cada término partido en primos. */
const TOP = [2, 7, 5, 5];
const BOTTOM = [3, 5, 3, 7];

type State = { top: Chip[]; bottom: Chip[]; sel: number | null; checked: boolean };
const fresh = (ps: number[]) => ps.map((p) => ({ p, gone: false }));
const INITIAL: State = { top: fresh(TOP), bottom: fresh(BOTTOM), sel: null, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = (v: unknown, ref: number[]) => Array.isArray(v) && v.length === ref.length && v.every((c, i) => c && (c as Chip).p === ref[i]);
  if (!ok(s.top, TOP) || !ok(s.bottom, BOTTOM)) return INITIAL;
  const top = (s.top as Chip[]).map((c) => ({ p: c.p, gone: c.gone === true }));
  const bottom = (s.bottom as Chip[]).map((c) => ({ p: c.p, gone: c.gone === true }));
  const goneTop = top.filter((c) => c.gone).map((c) => c.p).sort().join();
  const goneBottom = bottom.filter((c) => c.gone).map((c) => c.p).sort().join();
  if (goneTop !== goneBottom) return INITIAL;
  const sel = typeof s.sel === "number" && top[s.sel] && !top[s.sel]!.gone ? s.sel : null;
  return { top, bottom, sel, checked: s.checked === true };
};

/** Pulsar arriba elige una ficha; pulsar abajo una igual las tacha a las dos. */
export function pickTop(s: State, i: number): State {
  const c = s.top[i];
  if (!c || c.gone) return s;
  return { ...s, sel: s.sel === i ? null : i, checked: false };
}
export function pickBottom(s: State, j: number): State {
  const b = s.bottom[j];
  if (s.sel === null || !b || b.gone) return s;
  if (s.top[s.sel]!.p !== b.p) return { ...s, sel: null };
  return {
    top: s.top.map((c, k) => (k === s.sel ? { ...c, gone: true } : c)),
    bottom: s.bottom.map((c, k) => (k === j ? { ...c, gone: true } : c)),
    sel: null,
    checked: false,
  };
}

export function checkCancel(s: State) {
  const up = s.top.filter((c) => !c.gone).map((c) => c.p);
  const down = s.bottom.filter((c) => !c.gone).map((c) => c.p);
  const common = up.find((p) => down.includes(p));
  if (common) return { ok: false, message: `Todavía hay un ${common} arriba y otro abajo: se pueden tachar.` };
  return { ok: true, message: `Conseguido: queda (${up.join(" · ")}) / (${down.join(" · ")}) = 10/9, sin hacer productos grandes.` };
}

export default function E19MultFracciones() {
  const [state, setState] = useNotebookState("n2e-19", INITIAL, validate);
  const result = state.checked ? checkCancel(state) : null;

  const pages: NotebookPage[] = [
    {
      title: "El producto como área",
      beats: 3,
      tutor: { say: ["En el cuadrado unidad, una fracción toma columnas y la otra filas. El cruce es el producto: numerador por numerador y denominador por denominador."], doubts: [{ id: "comun", label: "¿Hace falta común denominador?", message: "No: eso es para sumar y restar. Para multiplicar, no." }] },
    },
    {
      title: "Una parte de una parte",
      beats: 2,
      tutor: { say: ["«La mitad de 4/5» es 1/2 · 4/5: se toma una parte de una parte."], doubts: [{ id: "menor", label: "¿Por qué sale menos?", message: "Porque solo se toma una parte de 4/5. Multiplicar por una fracción menor que 1 da un número más pequeño." }] },
    },
    {
      title: "Tachar antes de multiplicar",
      beats: 2,
      tutor: { say: ["Si se descomponen los términos en factores, los iguales de arriba y de abajo se tachan antes de multiplicar."], doubts: [{ id: "suma", label: "¿Vale en una suma?", message: "No: solo se tachan factores de un producto, nunca sumandos." }] },
    },
    {
      title: "Reto: tachar factores",
      done: result?.ok === true,
      tutor: { say: ["Tacha los factores iguales de arriba y de abajo en 14/15 · 25/21."], doubts: [{ id: "pista", label: "Dame una pista", message: "Pulsa una ficha de arriba y después una igual de abajo." }] },
    },
  ];

  return (
    <Notebook lessonId="n2e-19" title="Multiplicación de fracciones" level="2.º de ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const s = 240,
            x0 = 150,
            y0 = 30;
          return (
            <>
              <PageHeading eyebrow="Explicar · columnas por filas">El producto como área</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El cuadrado es la unidad. 2/3 son 2 de sus 3 columnas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>3/4 son 3 de sus 4 filas. Ahora el cuadrado tiene 3 · 4 = 12 casillas.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El cruce tiene 2 · 3 = 6 de las 12 casillas:</p>
                    <Formula tex="\dfrac{2}{3} \cdot \dfrac{3}{4} = \dfrac{2 \cdot 3}{3 \cdot 4} = \dfrac{6}{12} = \dfrac{1}{2}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrado unidad con dos tercios de las columnas y tres cuartos de las filas">
                    <rect x={x0} y={y0} width={(2 * s) / 3} height={s} fill={`${C.curve}44`} />
                    {beat >= 1 && <rect x={x0} y={y0 + s / 4} width={s} height={(3 * s) / 4} fill={`${C.secant}44`} />}
                    {[1, 2].map((i) => (
                      <line key={`v${i}`} x1={x0 + (i * s) / 3} x2={x0 + (i * s) / 3} y1={y0} y2={y0 + s} stroke={C.ink} strokeOpacity={0.5} />
                    ))}
                    {beat >= 1 &&
                      [1, 2, 3].map((i) => <line key={`h${i}`} x1={x0} x2={x0 + s} y1={y0 + (i * s) / 4} y2={y0 + (i * s) / 4} stroke={C.ink} strokeOpacity={0.5} />)}
                    {beat >= 2 && <rect x={x0} y={y0 + s / 4} width={(2 * s) / 3} height={(3 * s) / 4} fill="none" stroke={C.tangent} strokeWidth={4} />}
                    <rect x={x0} y={y0} width={s} height={s} fill="none" stroke={C.ink} strokeWidth={2} />
                    <text x={x0 + s / 3} y={y0 + s + 24} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.curve}>
                      2/3
                    </text>
                    {beat >= 1 && (
                      <text x={x0 - 12} y={y0 + s / 4 + (3 * s) / 8 + 6} textAnchor="end" fontSize={16} fontWeight={700} fill={C.secant}>
                        3/4
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={x0 + s + 12} y={y0 + s / 4 + (3 * s) / 8 + 6} fontSize={16} fontWeight={700} fill={C.tangent}>
                        6/12
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          const bx = 60,
            bw = 360,
            by = 120,
            bh = 50;
          return (
            <>
              <PageHeading eyebrow="Explicar · «de» es multiplicar">Una parte de una parte</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>¿Cuánto es la mitad de 4/5 de la barra?</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se parte cada quinto en dos: 4/5 son 8 décimos, y la mitad son 4 décimos.</p>
                    <Formula tex="\dfrac{1}{2} \cdot \dfrac{4}{5} = \dfrac{1 \cdot 4}{2 \cdot 5} = \dfrac{4}{10} = \dfrac{2}{5}" />
                    <Note tone="green">Sale menos que 4/5: es una parte de una parte.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La mitad de cuatro quintos de una barra">
                    {Array.from({ length: 10 }, (_, k) => (
                      <rect
                        key={k}
                        x={bx + (k * bw) / 10}
                        y={by}
                        width={bw / 10}
                        height={bh}
                        fill={beat >= 1 && k < 4 ? `${C.tangent}88` : k < 8 ? `${C.curve}44` : "#fffef7"}
                      />
                    ))}
                    {Array.from({ length: 4 }, (_, k) => (
                      <line key={`q${k}`} x1={bx + ((k + 1) * bw) / 5} x2={bx + ((k + 1) * bw) / 5} y1={by} y2={by + bh} stroke={C.ink} strokeWidth={1.6} />
                    ))}
                    {beat >= 1 &&
                      Array.from({ length: 5 }, (_, k) => (
                        <line key={`m${k}`} x1={bx + ((2 * k + 1) * bw) / 10} x2={bx + ((2 * k + 1) * bw) / 10} y1={by} y2={by + bh} stroke={C.ink} strokeOpacity={0.45} strokeDasharray="4 3" />
                      ))}
                    <rect x={bx} y={by} width={bw} height={bh} fill="none" stroke={C.ink} strokeWidth={2} />
                    <text x={bx + (2 * bw) / 5} y={by - 14} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.curve}>
                      4/5
                    </text>
                    {beat >= 1 && (
                      <text x={bx + (2 * bw) / 10} y={by + bh + 26} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.tangent}>
                        la mitad: 4/10 = 2/5
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · factores">Tachar antes de multiplicar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En 2/3 · 9/10 se descompone cada término en factores primos:</p>
                    <Formula tex="\dfrac{2}{3} \cdot \dfrac{9}{10} = \dfrac{2 \cdot 3 \cdot 3}{3 \cdot 2 \cdot 5}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un 2 y un 3 están arriba y abajo: se tachan. Queda 3/5 sin multiplicar números grandes.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fichas de primos tachadas arriba y abajo">
                    <PrimeChips x={150} y={110} primes={[2, 3, 3]} dim={beat >= 1 ? [0, 1] : []} r={20} />
                    <line x1={130} x2={310} y1={150} y2={150} stroke={C.ink} strokeWidth={2} />
                    <PrimeChips x={150} y={190} primes={[3, 2, 5]} dim={beat >= 1 ? [0, 1] : []} r={20} />
                    {beat >= 1 && (
                      <text x={330} y={159} fontSize={26} fill={C.tangent}>
                        = 3/5
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const r = 20;
        const chip = (c: Chip, x: number, y: number, sel: boolean, label: string, onPick: () => void) => {
          const color = c.p === 2 ? C.curve : c.p === 3 ? C.secant : c.p === 5 ? C.tangent : C.point;
          return (
            <g
              role="button"
              tabIndex={c.gone ? -1 : 0}
              aria-label={label}
              aria-pressed={sel}
              opacity={c.gone ? 0.25 : 1}
              style={{ cursor: c.gone ? "default" : "pointer" }}
              onClick={onPick}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onPick();
                }
              }}
            >
              <circle cx={x} cy={y} r={r} fill={sel ? `${color}88` : `${color}26`} stroke={color} strokeWidth={sel ? 3 : 1.6} />
              <text x={x} y={y + 7} textAnchor="middle" fontSize={19} fontWeight={600} fill={C.ink}>
                {c.p}
              </text>
              {c.gone && <line x1={x - r} y1={y + r} x2={x + r} y2={y - r} stroke={C.ink} strokeWidth={2} />}
            </g>
          );
        };
        const xs = [90, 138, 300, 348];
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: tachar factores</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Simplifica antes de multiplicar: tacha cada factor de arriba con uno igual de abajo.</p>
                <Formula tex="\dfrac{14}{15} \cdot \dfrac{25}{21} = \dfrac{2 \cdot 7}{3 \cdot 5} \cdot \dfrac{5 \cdot 5}{3 \cdot 7}" />
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: factores de dos fracciones">
                  <g data-notebook-interactive>
                    {state.top.map((c, i) => (
                      <g key={`t${i}`}>{chip(c, xs[i]!, 110, state.sel === i, `Arriba ${c.p}`, () => setState((s) => pickTop(s, i)))}</g>
                    ))}
                    {state.bottom.map((c, j) => (
                      <g key={`b${j}`}>{chip(c, xs[j]!, 210, false, `Abajo ${c.p}`, () => setState((s) => pickBottom(s, j)))}</g>
                    ))}
                  </g>
                  <line x1={60} x2={170} y1={160} y2={160} stroke={C.ink} strokeWidth={2} />
                  <line x1={270} x2={375} y1={160} y2={160} stroke={C.ink} strokeWidth={2} />
                  <text x={219} y={168} textAnchor="middle" fontSize={26} fill={C.ink}>
                    ·
                  </text>
                  {solved && (
                    <text x={466} y={168} textAnchor="end" fontSize={20} fill={C.tangent}>
                      = 10/9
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
