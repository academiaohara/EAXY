"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { PrimeChips } from "../naturales-1eso/shared";

type Chip = { b: number; gone: boolean };
type State = { num: Chip[]; den: Chip[]; sel: number | null; checked: boolean };
const INITIAL: State = {
  num: Array.from({ length: 4 }, () => ({ b: 6, gone: false })),
  den: [2, 2, 2, 2, 3, 3].map((b) => ({ b, gone: false })),
  sel: null,
  checked: false,
};
const chipList = (v: unknown, max: number): Chip[] | null =>
  Array.isArray(v) && v.length <= max && v.every((c) => c && [2, 3, 6].includes((c as Chip).b))
    ? v.map((c) => ({ b: (c as Chip).b, gone: (c as Chip).gone === true }))
    : null;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const num = chipList(s.num, 8),
    den = chipList(s.den, 6);
  if (!num || !den || den.length !== 6) return INITIAL;
  const sel = typeof s.sel === "number" && s.sel >= 0 && s.sel < num.length && !num[s.sel]!.gone ? s.sel : null;
  return { num, den, sel, checked: s.checked === true };
};

/** Pulsar una ficha del numerador: un 6 se parte en 2 · 3; otra ficha se selecciona para tachar. */
export function pickNum(s: State, i: number): State {
  const c = s.num[i];
  if (!c || c.gone) return s;
  if (c.b === 6) return { ...s, num: [...s.num.slice(0, i), { b: 2, gone: false }, { b: 3, gone: false }, ...s.num.slice(i + 1)], sel: null, checked: false };
  return { ...s, sel: s.sel === i ? null : i, checked: false };
}

/** Pulsar una ficha del denominador con una del numerador elegida: se tachan si tienen la misma base. */
export function pickDen(s: State, j: number): State {
  const d = s.den[j];
  if (s.sel === null || !d || d.gone) return s;
  const n = s.num[s.sel]!;
  if (n.b !== d.b) return { ...s, sel: null };
  return {
    ...s,
    num: s.num.map((c, k) => (k === s.sel ? { ...c, gone: true } : c)),
    den: s.den.map((c, k) => (k === j ? { ...c, gone: true } : c)),
    sel: null,
    checked: false,
  };
}

/** Reto: simplificar 6⁴ : (2⁴ · 3²). */
export function checkSimplify(s: State) {
  const left = s.den.filter((c) => !c.gone);
  if (left.length) {
    const twos = left.filter((c) => c.b === 2).length,
      threes = left.length - twos;
    const parts = [twos ? (twos === 1 ? "un 2" : `${twos} doses`) : "", threes ? (threes === 1 ? "un 3" : `${threes} treses`) : ""].filter(Boolean).join(" y ");
    const sixes = s.num.some((c) => c.b === 6 && !c.gone);
    return {
      ok: false,
      message: `Abajo quedan ${parts} sin tachar. ${sixes ? "Un 6 no se tacha con un 2 ni con un 3: pártelo en 2 · 3." : "Tacha cada uno con una ficha igual de arriba."}`,
    };
  }
  const rest = s.num.filter((c) => !c.gone).map((c) => c.b);
  if (rest.some((b) => b !== 3) || rest.length !== 2) return { ok: false, message: "Arriba tienen que quedar solo las fichas que no se han podido tachar." };
  return { ok: true, message: "Conseguido: 6⁴ = 2⁴ · 3⁴. Se tachan los cuatro doses y dos treses: quedan 3² = 9." };
}

export default function E08Potencias() {
  const [state, setState] = useNotebookState("n2e-08", INITIAL, validate);
  const result = state.checked ? checkSimplify(state) : null;

  const pages: NotebookPage[] = [
    {
      title: "Potencias de enteros",
      beats: 2,
      tutor: { say: ["Con base negativa, el signo depende del exponente: par, positivo; impar, negativo."], doubts: [{ id: "paren", label: "¿(−2)⁴ o −2⁴?", message: "(−2)⁴ = 16: el signo va dentro. −2⁴ = −16: se eleva solo el 2." }] },
    },
    {
      title: "Potencia de un producto",
      beats: 2,
      tutor: { say: ["La potencia de un producto es el producto de las potencias."], doubts: [{ id: "suma", label: "¿Vale con la suma?", message: "No: (2 + 3)⁴ = 625 y 2⁴ + 3⁴ = 97." }] },
    },
    {
      title: "Misma base",
      beats: 3,
      tutor: { say: ["Producto: se suman los exponentes. Cociente: se restan."], doubts: [{ id: "cero", label: "¿Por qué a⁰ = 1?", message: "Porque a⁵ : a⁵ = 1, y restando exponentes sale a⁰." }] },
    },
    {
      title: "Potencia de una potencia",
      beats: 1,
      tutor: { say: ["Se deja la base y se multiplican los exponentes."], doubts: [{ id: "no", label: "¿No se suman?", message: "(2³)⁴ son 4 grupos de 3 doses: 12 doses. Se multiplican." }] },
    },
    {
      title: "Reto: simplificar 6⁴ : (2⁴ · 3²)",
      done: result?.ok === true,
      tutor: { say: ["Parte los 6 en 2 · 3 y tacha cada ficha de abajo con una igual de arriba."], doubts: [{ id: "pista", label: "Dame una pista", message: "Pulsa un 6 para partirlo. Después pulsa una ficha de arriba y una igual de abajo." }] },
    },
  ];

  return (
    <Notebook lessonId="n2e-08" title="Operaciones con potencias" level="2.º de ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const vals = [1, 2, 3, 4, 5, 6].map((n) => (-2) ** n);
          return (
            <>
              <PageHeading eyebrow="Explicar · el signo">Potencias de enteros</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>(−2)ⁿ para n = 1, 2, 3…: cada nuevo factor −2 duplica el valor y le cambia el signo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Exponente par, positivo (azul); exponente impar, negativo (rojo).</p>
                    <Formula tex="(-2)^5 = -32 \qquad (-2)^6 = 64" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Potencias de −2 alternando de signo">
                    <line x1={40} x2={450} y1={180} y2={180} stroke={C.ink} strokeWidth={1.6} />
                    {vals.map((v, i) => {
                      const h = Math.abs(v) * 2;
                      const color = beat >= 1 ? (v < 0 ? C.derivative : C.curve) : C.muted;
                      return (
                        <g key={i}>
                          <rect x={70 + i * 64} y={v > 0 ? 180 - h : 180} width={34} height={h} fill={`${color}55`} stroke={color} />
                          <text x={87 + i * 64} y={v > 0 ? 172 - h : 196 + h} textAnchor="middle" fontSize={13} fill={color}>
                            {v < 0 ? `−${-v}` : v}
                          </text>
                          <text x={87 + i * 64} y={v > 0 ? 200 : 170} textAnchor="middle" fontSize={12} fill={C.muted}>
                            n = {i + 1}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · repartir el exponente">Potencia de un producto</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>(2 · 5)³ son tres parejas 2 · 5. Se pueden reordenar: los doses juntos y los cincos juntos.</p>
                    <Formula tex="(2 \cdot 5)^3 = 2^3 \cdot 5^3 = 1000" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Sirve para calcular por el camino fácil: 5⁶ · 2⁶ = 10⁶. Lo mismo con el cociente.</p>
                    <Note tone="red">Con sumas no vale: (2 + 3)⁴ ≠ 2⁴ + 3⁴.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres parejas de 2 y 5 reordenadas">
                    {[0, 1, 2].map((g) => (
                      <g key={g}>
                        <rect x={40 + g * 130} y={50} width={110} height={56} rx={10} fill="none" stroke={C.muted} strokeDasharray="5 4" />
                        <PrimeChips x={52 + g * 130} y={78} primes={[2, 5]} r={18} />
                      </g>
                    ))}
                    {beat >= 1 && (
                      <>
                        <PrimeChips x={100} y={200} primes={[2, 2, 2]} r={18} />
                        <PrimeChips x={100} y={260} primes={[5, 5, 5]} r={18} />
                        <text x={300} y={206} fontSize={18} fill={C.ink}>
                          2³
                        </text>
                        <text x={300} y={266} fontSize={18} fill={C.ink}>
                          5³
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · contar fichas">Misma base</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Producto: se juntan las fichas.</p>
                    <Formula tex="3^4 \cdot 3^2 = 3^{4+2} = 3^6" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cociente: cada ficha de abajo tacha una de arriba.</p>
                    <Formula tex="7^8 : 7^5 = 7^{8-5} = 7^3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Si se tachan todas, queda 1: a⁰ = 1.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fichas de potencias de la misma base">
                    <PrimeChips x={40} y={50} primes={[3, 3, 3, 3]} r={16} />
                    <PrimeChips x={220} y={50} primes={[3, 3]} r={16} />
                    <text x={196} y={56} textAnchor="middle" fontSize={18} fill={C.ink}>
                      ·
                    </text>
                    {beat >= 1 && (
                      <>
                        <PrimeChips x={40} y={150} primes={Array.from({ length: 8 }, () => 7)} dim={[0, 1, 2, 3, 4]} r={16} />
                        <line x1={40} x2={360} y1={180} y2={180} stroke={C.ink} strokeWidth={1.6} />
                        <PrimeChips x={40} y={210} primes={Array.from({ length: 5 }, () => 7)} dim={[0, 1, 2, 3, 4]} r={16} />
                      </>
                    )}
                    {beat >= 2 && (
                      <text x={40} y={290} fontSize={16} fill={C.ink}>
                        7⁵ : 7⁵ = 7⁰ = 1
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar · grupos de grupos">Potencia de una potencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>(2³)⁴ son cuatro grupos de tres doses: doce doses.</p>
                  <Formula tex="(2^3)^4 = 2^{3 \cdot 4} = 2^{12}" />
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro grupos de tres doses">
                    {[0, 1, 2, 3].map((g) => (
                      <g key={g}>
                        <rect x={60} y={30 + g * 66} width={150} height={50} rx={10} fill="none" stroke={C.muted} strokeDasharray="5 4" />
                        <PrimeChips x={72} y={55 + g * 66} primes={[2, 2, 2]} r={16} />
                      </g>
                    ))}
                    <text x={300} y={170} fontSize={22} fill={C.ink}>
                      4 · 3 = 12
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const r = 17,
          gap = 2 * r + 8;
        const chip = (c: Chip, x: number, y: number, sel: boolean, label: string, onPick: () => void) => {
          const color = c.b === 2 ? C.curve : c.b === 3 ? C.secant : C.point;
          return (
            <g
              role="button"
              tabIndex={c.gone ? -1 : 0}
              aria-label={label}
              aria-pressed={sel}
              style={{ cursor: c.gone ? "default" : "pointer" }}
              opacity={c.gone ? 0.25 : 1}
              onClick={onPick}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onPick();
                }
              }}
            >
              <circle cx={x} cy={y} r={r} fill={sel ? `${color}88` : `${color}26`} stroke={color} strokeWidth={sel ? 3 : 1.6} />
              <text x={x} y={y + 6} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.ink}>
                {c.b}
              </text>
              {c.gone && <line x1={x - r} y1={y + r} x2={x + r} y2={y - r} stroke={C.ink} strokeWidth={2} />}
            </g>
          );
        };
        const x0 = (n: number) => 240 - ((n - 1) * gap) / 2;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: simplificar 6⁴ : (2⁴ · 3²)</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Simplifica tachando fichas iguales arriba y abajo.</p>
                <Formula tex="\dfrac{6^4}{2^4 \cdot 3^2}" />
                <p className="nb-caption">Pulsa un 6 para partirlo en 2 · 3. Para tachar, pulsa una ficha de arriba y otra igual de abajo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: fichas del dividendo y del divisor">
                  <g data-notebook-interactive>
                    {state.num.map((c, i) => (
                      <g key={`n${i}`}>{chip(c, x0(state.num.length) + i * gap, 100, state.sel === i, `Arriba ${c.b}`, () => setState((s) => pickNum(s, i)))}</g>
                    ))}
                    {state.den.map((c, j) => (
                      <g key={`d${j}`}>{chip(c, x0(state.den.length) + j * gap, 220, false, `Abajo ${c.b}`, () => setState((s) => pickDen(s, j)))}</g>
                    ))}
                  </g>
                  <line x1={60} x2={400} y1={160} y2={160} stroke={C.ink} strokeWidth={2} />
                  {solved && (
                    <text x={450} y={166} textAnchor="end" fontSize={18} fill={C.tangent}>
                      = 9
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
