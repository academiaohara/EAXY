"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { FractionBar, nat, natTex, PrimeChips } from "../naturales-1eso/shared";

const ESPIGA_SRC = "/lesson/notebook/enteros-racionales-2-4esoa/espiga-trigo.png";

function EspigaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <line x1={x} y1={y + 24} x2={x} y2={y - 22} stroke={C.secant} strokeWidth={2} strokeLinecap="round" />
      {[-14, -4, 6].map((dy) => (
        <g key={dy}>
          <ellipse cx={x - 6} cy={y + dy} rx={5} ry={3} transform={`rotate(-30 ${x - 6} ${y + dy})`} fill="#f5d85a" stroke={C.ink} strokeWidth={1.3} />
          <ellipse cx={x + 6} cy={y + dy} rx={5} ry={3} transform={`rotate(30 ${x + 6} ${y + dy})`} fill="#f5d85a" stroke={C.ink} strokeWidth={1.3} />
        </g>
      ))}
    </g>
  );
}

type Chip = { p: number; gone: boolean };

const TOP_PRIMES = [2, 2, 3];
const BOT_PRIMES = [2, 2, 7];
const BUDGET = 2380;
const STEP_EUR = 170;
const LEFT = 56;
const RIGHT = 444;
const xEur = (v: number) => LEFT + (v / BUDGET) * (RIGHT - LEFT);
const STEP_PX = (RIGHT - LEFT) / (BUDGET / STEP_EUR);

export type SimplificarOperadorState = {
  top: Chip[];
  bottom: Chip[];
  sel: number | null;
  gasto: number;
  resto: number;
  checked: boolean;
};

const makeChips = (ps: number[]): Chip[] => ps.map((p) => ({ p, gone: false }));

export const INITIAL_SIMPLIFICAR_OPERADOR: SimplificarOperadorState = {
  top: makeChips(TOP_PRIMES),
  bottom: makeChips(BOT_PRIMES),
  sel: null,
  gasto: 680,
  resto: 1700,
  checked: false,
};

const snapEur = (v: unknown, fb: number) =>
  Math.round(num(v, fb, 0, BUDGET) / STEP_EUR) * STEP_EUR;

const validate = (raw: unknown): SimplificarOperadorState => {
  const s = (raw ?? {}) as Partial<SimplificarOperadorState>;
  const okArr = (v: unknown, ref: number[]) =>
    Array.isArray(v) && v.length === ref.length && v.every((c, i) => c && (c as Chip).p === ref[i]);
  if (!okArr(s.top, TOP_PRIMES) || !okArr(s.bottom, BOT_PRIMES)) return INITIAL_SIMPLIFICAR_OPERADOR;
  const top = (s.top as Chip[]).map((c) => ({ p: c.p, gone: c.gone === true }));
  const bottom = (s.bottom as Chip[]).map((c) => ({ p: c.p, gone: c.gone === true }));
  const goneTop = top.filter((c) => c.gone).map((c) => c.p).sort().join();
  const goneBot = bottom.filter((c) => c.gone).map((c) => c.p).sort().join();
  if (goneTop !== goneBot) return INITIAL_SIMPLIFICAR_OPERADOR;
  const sel = typeof s.sel === "number" && top[s.sel] && !top[s.sel]!.gone ? s.sel : null;
  return {
    top,
    bottom,
    sel,
    gasto: snapEur(s.gasto, INITIAL_SIMPLIFICAR_OPERADOR.gasto),
    resto: snapEur(s.resto, INITIAL_SIMPLIFICAR_OPERADOR.resto),
    checked: s.checked === true,
  };
};

/** Selecciona una ficha del numerador para simplificar 12/28. */
export function pickTopChip(s: SimplificarOperadorState, i: number): SimplificarOperadorState {
  const c = s.top[i];
  if (!c || c.gone) return s;
  return { ...s, sel: s.sel === i ? null : i, checked: false };
}

/** Tacha una ficha del denominador con la seleccionada arriba si coinciden. */
export function pickBottomChip(s: SimplificarOperadorState, j: number): SimplificarOperadorState {
  const b = s.bottom[j];
  if (s.sel === null || !b || b.gone) return s;
  if (s.top[s.sel]!.p !== b.p) return { ...s, sel: null };
  return {
    ...s,
    top: s.top.map((c, k) => (k === s.sel ? { ...c, gone: true } : c)),
    bottom: s.bottom.map((c, k) => (k === j ? { ...c, gone: true } : c)),
    sel: null,
    checked: false,
  };
}

/** Comprueba simplificación de 12/28 → 3/7, gasto G = 1 020 € y resto R = 1 360 €. */
export function checkSimplificarOperador(s: SimplificarOperadorState) {
  const up = s.top.filter((c) => !c.gone).map((c) => c.p);
  const down = s.bottom.filter((c) => !c.gone).map((c) => c.p);
  const common = up.find((p) => down.includes(p));
  if (common) {
    return {
      ok: false,
      message: `Aún queda un factor ${common} repetido arriba y abajo en 12/28. Táchalos hasta llegar a la irreducible 3/7.`,
    };
  }
  if (s.gasto !== 1020) {
    return {
      ok: false,
      message:
        s.gasto === 1360
          ? `En Gasto G marcas ${nat(1360)} €, que es lo que queda. El gasto es 3/7 de ${nat(2380)} € = (${nat(2380)} : 7) · 3 = ${nat(1020)} €.`
          : `En Gasto G marcas ${nat(s.gasto)} €. Como ${nat(2380)} : 7 = 340, los 3/7 son 3 · 340 = ${nat(1020)} €.`,
    };
  }
  if (s.resto !== 1360) {
    return {
      ok: false,
      message: `En Resto R marcas ${nat(s.resto)} €. Al gastar ${nat(1020)} € de ${nat(2380)} €, le quedan ${nat(2380)} − ${nat(1020)} = ${nat(1360)} € (4/7).`,
    };
  }
  return {
    ok: true,
    message: `Conseguido: 12/28 = 3/7; gasta 3/7 de ${nat(2380)} € = ${nat(1020)} € y le quedan ${nat(1360)} €.`,
  };
}

export default function A05SimplificarOperador() {
  const [state, setState] = useNotebookState("n4a-05", INITIAL_SIMPLIFICAR_OPERADOR, validate);
  const result = state.checked ? checkSimplificarOperador(state) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Equivalentes y productos cruzados",
      beats: 3,
      tutor: {
        say: ["Dos fracciones equivalentes representan el mismo número: sus productos cruzados coinciden y ocupan la misma parte."],
        doubts: [
          {
            id: "cruzados",
            label: "¿Por qué funciona a · d = b · c?",
            message: "Porque al pasar a/b y c/d a denominador común b · d quedan (a · d)/(b · d) y (b · c)/(b · d).",
          },
        ],
      },
    },
    {
      title: "Simplificar hasta la irreducible",
      beats: 3,
      tutor: {
        say: ["Divide entre divisores comunes (o el m.c.d.) hasta que numerador y denominador sean primos entre sí, con denominador positivo."],
        doubts: [
          {
            id: "signo-den",
            label: "¿Qué hago con un menos en el denominador?",
            message: "Lo subes al numerador o delante: 15/(−6) = −15/6 = −5/2.",
          },
        ],
      },
    },
    {
      title: "Operador y cálculo del total",
      beats: 3,
      tutor: {
        say: ["Para calcular a/b de C, divide C entre b y multiplica por a; para recuperar el total desde la parte, multiplica por b/a."],
        doubts: [
          {
            id: "inverso",
            label: "¿Cómo paso del trozo de maíz al total de la parcela?",
            message: "Si 4/5 son de trigo, queda 1/5 de maíz (= 100 m²); toda la parcela mide 5 · 100 = 500 m².",
          },
        ],
      },
    },
    {
      title: "Reto: simplifica y calcula el resto",
      done: solved,
      tutor: {
        say: ["Simplifica primero 12/28 tachando factores comunes y sitúa luego el gasto G y lo que queda R sobre 2 380 €."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "12/28 = 3/7. Divide 2 380 : 7 = 340 € cada séptimo: G = 3 · 340 = 1 020 € y R = 2 380 − 1 020 = 1 360 €.",
          },
        ],
      },
    },
  ];

  const chipColor = (p: number) => (p === 2 ? C.curve : p === 3 ? C.secant : C.tangent);
  const xsChips = [168, 224, 280];
  const upLeft = state.top.filter((c) => !c.gone).reduce((a, c) => a * c.p, 1);
  const downLeft = state.bottom.filter((c) => !c.gone).reduce((a, c) => a * c.p, 1);

  return (
    <Notebook
      lessonId="n4a-05"
      title="Fracciones equivalentes, simplificación y operador"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_SIMPLIFICAR_OPERADOR)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · mismo número, distinta escritura">Equivalentes y productos cruzados</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Dos fracciones son <strong>equivalentes</strong> si representan el mismo número. Se obtienen multiplicando o dividiendo arriba y abajo por el mismo entero no nulo.
                  </p>
                  <Formula tex="\dfrac{2}{3} = \dfrac{6}{9} = \dfrac{10}{15}" />
                  <Reveal at={1} beat={beat}>
                    <p>Se comprueban con los <strong>productos cruzados</strong>:</p>
                    <Formula tex="\dfrac{a}{b} = \dfrac{c}{d} \iff a \cdot d = b \cdot c" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Sumar el mismo número arriba y abajo <strong>no</strong> conserva el valor: <strong>1/2 ≠ 3/4</strong>, aunque 1 + 2 = 3 y 2 + 2 = 4.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras equivalentes de 2/3, 6/9 y 10/15, productos cruzados y contraste con sumar 2">
                    <text x={44} y={34} fontSize={13} fontWeight={600} fill={C.curve}>
                      2/3 = 6/9 = 10/15 (misma área coloreada)
                    </text>
                    <FractionBar x={44} y={44} w={260} h={24} d={3} n={2} color={C.curve} />
                    <FractionBar x={44} y={76} w={260} h={24} d={9} n={6} color={C.secant} />
                    <FractionBar x={44} y={108} w={260} h={24} d={15} n={10} color={C.tangent} />
                    <text x={320} y={61} fontSize={14} fontWeight={600} fill={C.curve}>2/3</text>
                    <text x={320} y={93} fontSize={14} fontWeight={600} fill={C.secant}>6/9</text>
                    <text x={320} y={125} fontSize={14} fontWeight={600} fill={C.tangent}>10/15</text>

                    {beat >= 1 && (
                      <g>
                        <rect x={44} y={150} width={392} height={66} rx={8} fill={`${C.curve}10`} stroke={C.curve} strokeWidth={1.4} />
                        <text x={118} y={178} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.ink}>2/3</text>
                        <text x={174} y={178} textAnchor="middle" fontSize={16} fill={C.ink}>=</text>
                        <text x={232} y={178} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.ink}>10/15</text>
                        <text x={346} y={189} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                          2 · 15 = 3 · 10 = 30 ✓
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={44} y={232} width={392} height={68} rx={8} fill={`${INK.red}10`} stroke={INK.red} strokeWidth={1.5} />
                        <text x={240} y={256} textAnchor="middle" fontSize={14} fontWeight={600} fill={INK.red}>
                          Sumar 2 arriba y abajo cambia el número:
                        </text>
                        <text x={240} y={282} textAnchor="middle" fontSize={15} fontWeight={600} fill={INK.red}>
                          1/2 = 0,5 ≠ 3/4 = 0,75 (1 · 4 ≠ 2 · 3)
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
          return (
            <>
              <PageHeading eyebrow="Explicar · m.c.d. y signos">Simplificar hasta la irreducible</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    <strong>Simplificar</strong> es dividir numerador y denominador por un divisor común hasta que sean primos entre sí (fracción <strong>irreducible</strong>).
                  </p>
                  <Formula tex={`\\dfrac{28}{24} = \\dfrac{7}{6} \\qquad \\dfrac{${natTex(5000)}}{${natTex(7500)}} = \\dfrac{2}{3}`} />
                  <Reveal at={1} beat={beat}>
                    <p>El signo de la irreducible se deja en el numerador o delante, con denominador positivo:</p>
                    <Formula tex="\dfrac{15}{-6} = -\dfrac{5}{2} \qquad \dfrac{-10}{35} = \dfrac{8}{-28} = -\dfrac{2}{7}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Cálculo mental: la mitad de la quinta parte de −4 es (−4) · 1/5 · 1/2 = −4/10 = <strong>−2/5</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Simplificación de 28/24 y de 5 000 / 7 500 y equivalencia de −10/35 con 8/−28">
                    <text x={44} y={38} fontSize={14} fontWeight={600} fill={C.curve}>
                      28/24 tachando factores comunes → 7/6
                    </text>
                    <PrimeChips x={56} y={70} primes={[2, 2, 7]} dim={[0, 1]} r={15} />
                    <line x1={48} y1={98} x2={196} y2={98} stroke={C.ink} strokeWidth={1.8} />
                    <PrimeChips x={56} y={126} primes={[2, 2, 2, 3]} dim={[0, 1]} r={15} />
                    <text x={218} y={104} fontSize={17} fontWeight={600} fill={C.tangent}>
                      = 7/6
                    </text>

                    <rect x={286} y={54} width={154} height={74} rx={8} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.5} />
                    <text x={363} y={84} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                      m.c.d. = {nat(2500)}
                    </text>
                    <text x={363} y={108} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                      {nat(5000)}/{nat(7500)} = 2/3
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={44} y={168} width={392} height={68} rx={8} fill={`${INK.red}10`} stroke={INK.red} strokeWidth={1.5} />
                        <text x={240} y={196} textAnchor="middle" fontSize={15} fontWeight={600} fill={INK.red}>
                          Misma irreducible: (−10)/35 = 8/(−28) = −2/7
                        </text>
                        <text x={240} y={220} textAnchor="middle" fontSize={14} fill={C.ink}>
                          15/(−6) = (−15)/6 = −5/2 (denominador positivo)
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={276} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.point}>
                        (−4) · 1/5 · 1/2 = −4/10 = −2/5
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar · directo e inverso">Operador y cálculo del total</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La fracción actúa como <strong>operador</strong>: primero divide por el denominador y luego multiplica por el numerador:
                  </p>
                  <Formula tex="\dfrac{3}{4}\text{ de } 500\text{ €} = (500 : 4) \cdot 3 = 125 \cdot 3 = 375\text{ €}" />
                  <Reveal at={1} beat={beat}>
                    <p>Al revés, conocida una parte, se multiplica por la inversa:</p>
                    <Formula tex="\dfrac{2}{5}\text{ son } 160 \implies \text{total} = 160 \cdot \dfrac{5}{2} = 400" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Parcela: <strong>4/5</strong> de trigo y el resto (<strong>100 m²</strong>) de maíz → 1/5 = 100 m², total = <strong>500 m²</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres cuartos de 500 € y parcela de 4/5 trigo y 100 m² de maíz">
                    <text x={44} y={36} fontSize={14} fontWeight={600} fill={C.curve}>
                      3/4 de 500 € = 375 €
                    </text>
                    {[0, 1, 2, 3].map((i) => (
                      <g key={i}>
                        <rect
                          x={44 + i * 96}
                          y={48}
                          width={96}
                          height={40}
                          fill={i < 3 ? `${C.curve}38` : "#ffffff"}
                          stroke={C.curve}
                          strokeWidth={1.6}
                        />
                        <text x={92 + i * 96} y={73} textAnchor="middle" fontSize={14} fontWeight={600} fill={i < 3 ? C.curve : C.muted}>
                          125 €
                        </text>
                      </g>
                    ))}

                    {beat >= 1 && (
                      <g>
                        <text x={44} y={134} fontSize={14} fontWeight={600} fill={C.point}>
                          2/5 son 160 → cada quinto vale 80 → total 400
                        </text>
                        {[0, 1, 2, 3, 4].map((i) => (
                          <g key={i}>
                            <rect
                              x={44 + i * 76}
                              y={144}
                              width={76}
                              height={36}
                              fill={i < 2 ? `${C.point}34` : "#ffffff"}
                              stroke={C.point}
                              strokeWidth={1.5}
                            />
                            <text x={82 + i * 76} y={167} textAnchor="middle" fontSize={13} fill={i < 2 ? C.point : C.muted}>
                              80
                            </text>
                          </g>
                        ))}
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <Sketch
                          src={ESPIGA_SRC}
                          x={68}
                          y={248}
                          w={42}
                          h={56}
                          fallback={<EspigaFallback x={68} y={248} />}
                        />
                        <text x={106} y={222} fontSize={14} fontWeight={600} fill={C.tangent}>
                          Parcela: 4/5 trigo + 1/5 maíz (100 m²) = 500 m²
                        </text>
                        {[0, 1, 2, 3, 4].map((i) => (
                          <g key={i}>
                            <rect
                              x={106 + i * 66}
                              y={234}
                              width={66}
                              height={38}
                              fill={i < 4 ? "#f5d85a55" : `${C.tangent}40`}
                              stroke={C.ink}
                              strokeWidth={1.4}
                            />
                            <text x={139 + i * 66} y={258} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                              100 m²
                            </text>
                          </g>
                        ))}
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const tracks = [
          { key: "gasto" as const, val: state.gasto, label: "Gasto G (12/28)", color: INK.red, y: 196 },
          { key: "resto" as const, val: state.resto, label: "Resto R (lo que queda)", color: C.curve, y: 248 },
        ];

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Simplifica y calcula el resto</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Montserrat ahorra <strong>{nat(BUDGET)} €</strong> y gasta <strong>12/28</strong> en un equipo.
                </p>
                <p>
                  1. Tacha los factores repetidos en <strong>12/28</strong> hasta dejarla irreducible.
                  <br />
                  2. Arrastra <strong>G</strong> hasta el gasto y <strong>R</strong> hasta el dinero que le queda.
                </p>
                <Note tone="blue">
                  Marcado: G = {nat(state.gasto)} € · R = {nat(state.resto)} € (pasos de 170 €).
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                  <button type="button" onClick={() => setState(INITIAL_SIMPLIFICAR_OPERADOR)}>
                    Reiniciar
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: simplificar 12/28 y situar gasto y resto de 2 380 €">
                  <g pointerEvents="none">
                    <text x={44} y={32} fontSize={13} fontWeight={600} fill={C.ink}>
                      1. Simplifica 12/28 (pulsa un factor arriba y otro igual abajo):
                    </text>
                    <line x1={134} y1={88} x2={314} y2={88} stroke={C.ink} strokeWidth={2} />
                    <text x={338} y={94} fontSize={18} fill={C.ink}>=</text>
                    <text x={378} y={76} textAnchor="middle" fontSize={17} fontWeight={600} fill={upLeft === 3 ? C.tangent : C.ink}>
                      {upLeft}
                    </text>
                    <line x1={358} y1={88} x2={398} y2={88} stroke={upLeft === 3 && downLeft === 7 ? C.tangent : C.ink} strokeWidth={1.8} />
                    <text x={378} y={110} textAnchor="middle" fontSize={17} fontWeight={600} fill={downLeft === 7 ? C.tangent : C.ink}>
                      {downLeft}
                    </text>
                  </g>

                  <g data-notebook-interactive="true">
                    {state.top.map((c, i) => {
                      const col = chipColor(c.p);
                      const sel = state.sel === i;
                      const x = xsChips[i]!;
                      return (
                        <g
                          key={`t${i}`}
                          role="button"
                          tabIndex={c.gone ? -1 : 0}
                          aria-label={`Arriba ${c.p}`}
                          aria-pressed={sel}
                          opacity={c.gone ? 0.25 : 1}
                          style={{ cursor: c.gone ? "default" : "pointer" }}
                          onClick={() => setState((s) => pickTopChip(s, i))}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setState((s) => pickTopChip(s, i));
                            }
                          }}
                        >
                          <circle cx={x} cy={60} r={16} fill={sel ? `${col}77` : `${col}26`} stroke={col} strokeWidth={sel ? 3 : 1.6} />
                          <text x={x} y={65} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.ink} pointerEvents="none">
                            {c.p}
                          </text>
                          {c.gone && <line x1={x - 13} y1={73} x2={x + 13} y2={47} stroke={C.ink} strokeWidth={2} pointerEvents="none" />}
                        </g>
                      );
                    })}
                    {state.bottom.map((c, j) => {
                      const col = chipColor(c.p);
                      const x = xsChips[j]!;
                      return (
                        <g
                          key={`b${j}`}
                          role="button"
                          tabIndex={c.gone ? -1 : 0}
                          aria-label={`Abajo ${c.p}`}
                          opacity={c.gone ? 0.25 : 1}
                          style={{ cursor: c.gone ? "default" : "pointer" }}
                          onClick={() => setState((s) => pickBottomChip(s, j))}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setState((s) => pickBottomChip(s, j));
                            }
                          }}
                        >
                          <circle cx={x} cy={116} r={16} fill={`${col}26`} stroke={col} strokeWidth={1.6} />
                          <text x={x} y={121} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.ink} pointerEvents="none">
                            {c.p}
                          </text>
                          {c.gone && <line x1={x - 13} y1={129} x2={x + 13} y2={103} stroke={C.ink} strokeWidth={2} pointerEvents="none" />}
                        </g>
                      );
                    })}
                  </g>

                  <g pointerEvents="none">
                    <text x={44} y={160} fontSize={13} fontWeight={600} fill={C.ink}>
                      2. Sitúa gasto G y resto R sobre {nat(BUDGET)} €:
                    </text>
                    <line x1={LEFT - 10} y1={282} x2={RIGHT + 10} y2={282} stroke={C.ink} strokeWidth={1.8} />
                    {Array.from({ length: 15 }, (_, k) => {
                      const val = k * STEP_EUR;
                      const px = xEur(val);
                      const major = k % 7 === 0;
                      return (
                        <g key={val}>
                          <line x1={px} y1={174} x2={px} y2={282} stroke="#dbe2f0" strokeWidth={major ? 1.4 : 0.7} />
                          <line x1={px} y1={282 - (major ? 7 : 4)} x2={px} y2={282 + (major ? 7 : 4)} stroke={C.ink} strokeWidth={major ? 1.5 : 1} />
                        </g>
                      );
                    })}
                    {[0, 1190, 2380].map((val) => (
                      <text key={val} x={xEur(val)} y={304} textAnchor="middle" fontSize={12} fill={C.muted}>
                        {nat(val)} €
                      </text>
                    ))}
                  </g>

                  {tracks.map((tr) => {
                    const px = xEur(tr.val);
                    const color = solved ? C.tangent : tr.color;
                    return (
                      <g key={tr.key}>
                        <line x1={LEFT} y1={tr.y} x2={RIGHT} y2={tr.y} stroke={C.ink} strokeOpacity={0.18} strokeWidth={2} pointerEvents="none" />
                        <line x1={px} y1={tr.y} x2={px} y2={282} stroke={color} strokeDasharray="4 4" strokeWidth={1.4} pointerEvents="none" />
                        <text x={LEFT} y={tr.y - 12} fontSize={12} fontWeight={600} fill={color} pointerEvents="none">
                          {tr.label}
                        </text>
                        <text x={px} y={tr.y - 12} textAnchor="middle" fontSize={12} fontWeight={600} fill={color} pointerEvents="none">
                          {nat(tr.val)} €
                        </text>
                        <DraggablePoint
                          x={px}
                          y={tr.y}
                          label={tr.label}
                          color={color}
                          step={STEP_PX}
                          onMove={(mx) => {
                            const next = snapEur(((mx - LEFT) / (RIGHT - LEFT)) * BUDGET, tr.val);
                            setState((s) => ({ ...s, [tr.key]: next, checked: false }));
                          }}
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
