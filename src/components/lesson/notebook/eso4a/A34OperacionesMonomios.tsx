"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

import { hsub } from "../svg-sub";
export type Op4Chip = { b: "(2x²)²" | "−6" | "−1" | "2" | "3" | "x" | "y"; gone: boolean };
export type Op4State = {
  sign: 1 | -1;
  num: Op4Chip[];
  den: Op4Chip[];
  sel: { side: "num" | "den"; idx: number } | null;
  checked: boolean;
};

const VALID_NUM = new Set<Op4Chip["b"]>(["(2x²)²", "2", "3", "x", "y"]);
const VALID_DEN = new Set<Op4Chip["b"]>(["−6", "−1", "2", "3", "x"]);

export const INITIAL_OP4: Op4State = {
  sign: 1,
  num: [
    { b: "(2x²)²", gone: false },
    { b: "3", gone: false },
    { b: "y", gone: false },
  ],
  den: [
    { b: "−6", gone: false },
    { b: "x", gone: false },
    { b: "x", gone: false },
    { b: "x", gone: false },
  ],
  sel: null,
  checked: false,
};

const parseChips = (raw: unknown, allowed: Set<Op4Chip["b"]>, maxLen: number): Op4Chip[] | null => {
  if (!Array.isArray(raw) || raw.length > maxLen) return null;
  const out: Op4Chip[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") return null;
    const { b, gone } = item as { b?: unknown; gone?: unknown };
    if (typeof b !== "string" || !allowed.has(b as Op4Chip["b"])) return null;
    out.push({ b: b as Op4Chip["b"], gone: gone === true });
  }
  return out;
};

const validate = (raw: unknown): Op4State => {
  const s = (raw ?? {}) as Partial<Op4State>;
  const numChips = parseChips(s.num, VALID_NUM, 8);
  const denChips = parseChips(s.den, VALID_DEN, 6);
  if (!numChips || !denChips) return INITIAL_OP4;
  const sign: 1 | -1 = s.sign === -1 ? -1 : 1;
  const sel =
    s.sel &&
    (s.sel.side === "num" || s.sel.side === "den") &&
    typeof s.sel.idx === "number" &&
    s.sel.idx >= 0 &&
    s.sel.idx < (s.sel.side === "num" ? numChips.length : denChips.length) &&
    !(s.sel.side === "num" ? numChips[s.sel.idx]?.gone : denChips[s.sel.idx]?.gone)
      ? s.sel
      : null;
  return { sign, num: numChips, den: denChips, sel, checked: s.checked === true };
};

/**
 * Pulsar una ficha del numerador:
 * - si es (2x²)², se desarrolla en 2 · 2 · x · x · x · x;
 * - si hay una ficha igual seleccionada en el denominador, se tachan ambas;
 * - en otro caso, queda seleccionada.
 */
export function pickNumOp4(s: Op4State, idx: number): Op4State {
  const c = s.num[idx];
  if (!c || c.gone) return s;
  if (c.b === "(2x²)²") {
    const expanded: Op4Chip[] = [
      { b: "2", gone: false },
      { b: "2", gone: false },
      { b: "x", gone: false },
      { b: "x", gone: false },
      { b: "x", gone: false },
      { b: "x", gone: false },
    ];
    return {
      ...s,
      num: [...s.num.slice(0, idx), ...expanded, ...s.num.slice(idx + 1)],
      sel: null,
      checked: false,
    };
  }
  if (s.sel?.side === "den") {
    const d = s.den[s.sel.idx];
    if (d && !d.gone && d.b === c.b) {
      return {
        ...s,
        num: s.num.map((chip, k) => (k === idx ? { ...chip, gone: true } : chip)),
        den: s.den.map((chip, k) => (k === s.sel!.idx ? { ...chip, gone: true } : chip)),
        sel: null,
        checked: false,
      };
    }
  }
  const same = s.sel?.side === "num" && s.sel.idx === idx;
  return { ...s, sel: same ? null : { side: "num", idx }, checked: false };
}

/**
 * Pulsar una ficha del denominador:
 * - si es −6, se descompone en −1 · 2 · 3;
 * - si es −1, pasa el signo menos delante de la fracción;
 * - si hay una ficha igual seleccionada en el numerador, se tachan ambas;
 * - en otro caso, queda seleccionada.
 */
export function pickDenOp4(s: Op4State, idx: number): Op4State {
  const d = s.den[idx];
  if (!d || d.gone) return s;
  if (d.b === "−6") {
    return {
      ...s,
      den: [
        ...s.den.slice(0, idx),
        { b: "−1", gone: false },
        { b: "2", gone: false },
        { b: "3", gone: false },
        ...s.den.slice(idx + 1),
      ],
      sel: null,
      checked: false,
    };
  }
  if (d.b === "−1") {
    return {
      ...s,
      sign: s.sign === 1 ? -1 : 1,
      den: s.den.map((chip, k) => (k === idx ? { ...chip, gone: true } : chip)),
      sel: null,
      checked: false,
    };
  }
  if (s.sel?.side === "num") {
    const n = s.num[s.sel.idx];
    if (n && !n.gone && n.b === d.b) {
      return {
        ...s,
        num: s.num.map((chip, k) => (k === s.sel!.idx ? { ...chip, gone: true } : chip)),
        den: s.den.map((chip, k) => (k === idx ? { ...chip, gone: true } : chip)),
        sel: null,
        checked: false,
      };
    }
  }
  const same = s.sel?.side === "den" && s.sel.idx === idx;
  return { ...s, sel: same ? null : { side: "den", idx }, checked: false };
}

/** Reto: simplificar ((2x²)² · 3y) : (−6x³) = −2xy. */
export function checkMonomioOps4(s: Op4State) {
  if (s.num.some((c) => c.b === "(2x²)²" && !c.gone)) {
    return {
      ok: false,
      message: "Pulsa la ficha (2x²)² del numerador para desarrollar la potencia: 2 · 2 · x · x · x · x.",
    };
  }
  if (s.den.some((c) => c.b === "−6" && !c.gone)) {
    return {
      ok: false,
      message: "Pulsa la ficha −6 del denominador para descomponerla en −1 · 2 · 3.",
    };
  }
  if (s.den.some((c) => c.b === "−1" && !c.gone)) {
    return {
      ok: false,
      message: "Pulsa la ficha −1 del denominador para llevar el signo menos delante de la fracción.",
    };
  }
  const remDen = s.den.filter((c) => !c.gone);
  if (remDen.length > 0) {
    return {
      ok: false,
      message: `Quedan factores sin tachar en el denominador (${remDen.map((c) => c.b).join(" · ")}). Empareja cada ficha de abajo con una igual de arriba.`,
    };
  }
  const remNum = s.num.filter((c) => !c.gone).map((c) => c.b);
  const count = (target: Op4Chip["b"]) => remNum.filter((b) => b === target).length;
  if (s.sign !== -1 || count("2") !== 1 || count("3") !== 0 || count("x") !== 1 || count("y") !== 1) {
    return {
      ok: false,
      message: "Revisa los factores restantes: con signo − deben quedar arriba 2 · x · y = −2xy.",
    };
  }
  return {
    ok: true,
    message: "Conseguido: ((2x²)² · 3y) : (−6x³) = (4x⁴ · 3y) : (−6x³) = −2xy.",
  };
}

function chipColor(b: Op4Chip["b"]) {
  if (b === "(2x²)²" || b === "x") return C.curve;
  if (b === "−6" || b === "−1") return INK.red;
  if (b === "y") return C.point;
  return C.secant;
}

const chipWidth = (b: Op4Chip["b"]) => (b === "(2x²)²" ? 72 : 38);

function layoutRow(chips: Op4Chip[], centerX: number) {
  const gap = 6;
  const total = chips.reduce((acc, c) => acc + chipWidth(c.b), 0) + Math.max(0, chips.length - 1) * gap;
  let cur = centerX - total / 2;
  return chips.map((c) => {
    const w = chipWidth(c.b);
    const x = cur;
    cur += w + gap;
    return { x, w };
  });
}

export default function A34OperacionesMonomios() {
  const [state, setState] = useNotebookState("n4a-34", INITIAL_OP4, validate);
  const result = state.checked ? checkMonomioOps4(state) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Suma y resta de monomios",
      beats: 3,
      tutor: {
        say: ["Solo puedes sumar o restar monomios semejantes: opera los coeficientes y mantén intacta la parte literal."],
        doubts: [
          {
            id: "indicada",
            label: "¿Qué pasa con 7x − 2x²?",
            message: "No tienen la misma parte literal, así que la resta no se puede simplificar: queda indicada.",
          },
        ],
      },
    },
    {
      title: "Producto y potencia",
      beats: 3,
      tutor: {
        say: ["Multiplica coeficientes por coeficientes y letras por letras sumando exponentes; en una potencia, eleva también el coeficiente."],
        doubts: [
          {
            id: "raiz",
            label: "¿Cómo se eleva (√3 x)²?",
            message: "Elevando el coeficiente y la letra: (√3)² · x² = 3x².",
          },
        ],
      },
    },
    {
      title: "Cociente de monomios",
      beats: 3,
      tutor: {
        say: ["Divide los coeficientes y resta los exponentes. Si queda una letra en el denominador, el resultado ya no es un monomio."],
        doubts: [
          {
            id: "denominador",
            label: "¿Por qué 2x / x² no es un monomio?",
            message: "Porque al simplificar queda 2/x = 2x⁻¹: tiene exponente negativo y una letra en el denominador.",
          },
        ],
      },
    },
    {
      title: "Reto: simplifica ((2x²)² · 3y) : (−6x³)",
      done: solved,
      tutor: {
        say: ["Desarrolla primero la potencia (2x²)², descompón −6 en −1 · 2 · 3, pasa el −1 delante y tacha factores repetidos."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "(2x²)² = 4x⁴ = 2 · 2 · x · x · x · x. Al dividir entre −6x³ quedan signo −, un 2, una x y una y.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-34"
      title="Operaciones con monomios"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_OP4)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; solo semejantes">Suma y resta: solo semejantes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La suma o resta de monomios <strong>semejantes</strong> es otro monomio con la misma parte literal cuyo coeficiente es la suma de los coeficientes:
                  </p>
                  <Formula tex="7x^2 + 11x^2 = 18x^2" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="3xy - 4xy + 7xy = 6xy" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Si no son semejantes, la operación queda <strong>indicada</strong>: 7x − 2x² no se reduce.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Suma de monomios semejantes frente a suma indicada">
                    <rect x={54} y={38} width={104} height={46} rx={8} fill={`${C.curve}1c`} stroke={C.curve} strokeWidth={1.7} />
                    <text x={106} y={67} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.curve}>
                      {hsub("7x²")}
                    </text>
                    <text x={176} y={67} textAnchor="middle" fontSize={18} fill={C.ink}>
                      +
                    </text>
                    <rect x={194} y={38} width={104} height={46} rx={8} fill={`${C.curve}1c`} stroke={C.curve} strokeWidth={1.7} />
                    <text x={246} y={67} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.curve}>
                      {hsub("11x²")}
                    </text>
                    <text x={316} y={67} textAnchor="middle" fontSize={18} fill={C.ink}>
                      =
                    </text>
                    <rect x={334} y={38} width={96} height={46} rx={8} fill={`${C.tangent}20`} stroke={C.tangent} strokeWidth={1.9} />
                    <text x={382} y={67} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.tangent}>
                      {hsub("18x²")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={54} y={122} width={376} height={54} rx={9} fill={`${C.point}16`} stroke={C.point} strokeWidth={1.6} />
                        <text x={242} y={154} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.point}>
                          (3 − 4 + 7)xy = 6xy
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={54} y={210} width={376} height={64} rx={10} fill={`${INK.red}14`} stroke={INK.red} strokeWidth={1.8} />
                        <text x={242} y={238} textAnchor="middle" fontSize={16} fontWeight={700} fill={INK.red}>
                          {hsub("7x − 2x²  ≠  5x³")}
                        </text>
                        <text x={242} y={260} textAnchor="middle" fontSize={13} fill={C.muted}>
                          Distinta parte literal: queda indicada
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
              <PageHeading eyebrow="Explicar; multiplicar y elevar">Producto y potencia de un monomio</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para <strong>multiplicar</strong> monomios, se multiplican los coeficientes y se suman los exponentes de cada letra:
                  </p>
                  <Formula tex="(2x) \cdot (3x^2) = 6x^3 \qquad (2x) \cdot (3xy) = 6x^2y" />
                  <Reveal at={1} beat={beat}>
                    <p>En la <strong>potencia</strong> de un monomio, el exponente afecta al coeficiente y a cada letra:</p>
                    <Formula tex="(2x^2)^3 = 2^3 \cdot (x^2)^3 = 8x^6" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="(\sqrt{3}\,x)^2 \cdot (2x) = 3x^2 \cdot 2x = 6x^3" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Producto y potencia de monomios con suma y producto de exponentes">
                    <text x={52} y={40} fontSize={14} fill={C.curve}>
                      {hsub("Producto: (3x²) · (5xy)")}
                    </text>
                    <rect x={52} y={52} width={132} height={44} rx={8} fill={`${C.secant}1c`} stroke={C.secant} strokeWidth={1.6} />
                    <text x={118} y={79} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.secant}>
                      3 · 5 = 15
                    </text>
                    <rect x={196} y={52} width={144} height={44} rx={8} fill={`${C.curve}1c`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={268} y={79} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.curve}>
                      {hsub("x² · x · y = x³y")}
                    </text>
                    <text x={394} y={79} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.tangent}>
                      {hsub("15x³y")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={52} y={134} fontSize={14} fill={C.point}>
                          {hsub("Potencia: (2x²)³")}
                        </text>
                        <rect x={52} y={146} width={128} height={44} rx={8} fill={`${C.secant}1c`} stroke={C.secant} strokeWidth={1.6} />
                        <text x={116} y={173} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.secant}>
                          {hsub("2³ = 8")}
                        </text>
                        <rect x={192} y={146} width={148} height={44} rx={8} fill={`${C.point}1c`} stroke={C.point} strokeWidth={1.6} />
                        <text x={266} y={173} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.point}>
                          {hsub("(x²)³ = x²·³ = x⁶")}
                        </text>
                        <text x={394} y={173} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.tangent}>
                          {hsub("8x⁶")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={52} y={220} width={376} height={58} rx={9} fill={`${C.tangent}16`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={240} y={246} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                          {hsub("(√3 · x)² · (2x) = 3x² · 2x = 6x³")}
                        </text>
                        <text x={240} y={266} textAnchor="middle" fontSize={13} fill={C.muted}>
                          {hsub("La raíz cuadrada al cuadrado se simplifica: (√3)² = 3")}
                        </text>
                      </g>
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
              <PageHeading eyebrow="Explicar; restar exponentes">Cociente: puede no ser un monomio</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al <strong>dividir</strong> dos monomios, dividimos coeficientes y <strong>restamos</strong> los exponentes de cada letra:
                  </p>
                  <Formula tex="\frac{6x^3}{3x} = 2x^{3-1} = 2x^2" />
                  <Reveal at={1} beat={beat}>
                    <p>En operaciones combinadas con signos, primero el producto y luego el cociente:</p>
                    <Formula tex="\frac{5x^2 \cdot 4x}{-2x^2} = \frac{20x^3}{-2x^2} = -10x" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Si queda alguna letra en el denominador, el resultado <strong>no es un monomio</strong>: 2x : x² = 2/x.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cocientes que dan monomio y cociente que deja letra en el denominador">
                    <rect x={54} y={38} width={372} height={54} rx={9} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.7} />
                    <text x={240} y={71} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.tangent}>
                      {hsub("(6x³) : (3x) = 2x²  (sí es monomio)")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={54} y={118} width={372} height={66} rx={9} fill={`${C.curve}16`} stroke={C.curve} strokeWidth={1.7} />
                        <text x={240} y={146} textAnchor="middle" fontSize={15} fill={C.curve}>
                          {hsub("Con A = 5x², B = 4x, C = −2x²:")}
                        </text>
                        <text x={240} y={170} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.ink}>
                          {hsub("(A · B) : C = (20x³) : (−2x²) = −10x")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={54} y={214} width={372} height={66} rx={10} fill={`${INK.red}14`} stroke={INK.red} strokeWidth={1.8} />
                        <text x={240} y={244} textAnchor="middle" fontSize={17} fontWeight={700} fill={INK.red}>
                          {hsub("2x : x² = 2 / x  (NO es un monomio)")}
                        </text>
                        <text x={240} y={266} textAnchor="middle" fontSize={13} fill={C.muted}>
                          Queda x en el denominador (exponente negativo)
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const remNum = state.num.filter((c) => !c.gone);
        const remDen = state.den.filter((c) => !c.gone);
        const numLayout = layoutRow(state.num, 256);
        const denLayout = layoutRow(state.den, 256);

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Simplifica ((2x²)² · 3y) : (−6x³)</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Pulsa <strong>(2x²)²</strong> para desarrollar la potencia, parte <strong>−6</strong> en <strong>−1 · 2 · 3</strong>, lleva el <strong>−1</strong> delante y empareja cada factor de abajo con uno igual de arriba.
                </p>
                <Note tone="blue">
                  Signo: <strong>{state.sign === -1 ? "−" : "+"}</strong>; Arriba: {remNum.map((c) => c.b).join(" · ") || "1"} · Abajo: {remDen.map((c) => c.b).join(" · ") || "1"}
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: desarrollar y simplificar ((2x²)²; 3y) entre (−6x³)">
                  <text x={256} y={44} textAnchor="middle" fontSize={13} fill={C.muted} pointerEvents="none">
                    Pulsa potencias o compuestos para abrirlos; empareja factores iguales para tachar
                  </text>

                  <rect
                    x={16}
                    y={128}
                    width={36}
                    height={38}
                    rx={8}
                    fill={state.sign === -1 ? `${INK.red}22` : `${C.curve}16`}
                    stroke={state.sign === -1 ? INK.red : C.curve}
                    strokeWidth={1.8}
                    pointerEvents="none"
                  />
                  <text
                    x={34}
                    y={154}
                    textAnchor="middle"
                    fontSize={22}
                    fontWeight={700}
                    fill={state.sign === -1 ? INK.red : C.curve}
                    pointerEvents="none"
                  >
                    {state.sign === -1 ? "−" : "+"}
                  </text>

                  <g data-notebook-interactive="true">
                    {state.num.map((c, idx) => {
                      const { x: cx, w } = numLayout[idx]!;
                      const isSel = state.sel?.side === "num" && state.sel.idx === idx;
                      const col = chipColor(c.b);
                      return (
                        <g
                          key={`n-${idx}-${c.b}`}
                          role="button"
                          tabIndex={c.gone ? -1 : 0}
                          aria-label={`Numerador factor ${c.b}${c.gone ? ", tachado" : ""}`}
                          style={{ cursor: c.gone ? "default" : "pointer" }}
                          opacity={c.gone ? 0.25 : 1}
                          onClick={() => setState((s) => pickNumOp4(s, idx))}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setState((s) => pickNumOp4(s, idx));
                            }
                          }}
                        >
                          <rect
                            x={cx}
                            y={72}
                            width={w}
                            height={46}
                            rx={8}
                            fill={isSel ? `${col}36` : `${col}1c`}
                            stroke={isSel ? C.ink : col}
                            strokeWidth={isSel ? 2.6 : 1.8}
                          />
                          <text x={cx + w / 2} y={101} textAnchor="middle" fontSize={c.b.length > 3 ? 15 : 18} fontWeight={600} fill={col} pointerEvents="none">
                            {c.b}
                          </text>
                          {c.gone && (
                            <line x1={cx + 5} y1={112} x2={cx + w - 5} y2={78} stroke={INK.red} strokeWidth={2.5} pointerEvents="none" />
                          )}
                        </g>
                      );
                    })}
                  </g>

                  <line x1={64} y1={148} x2={450} y2={148} stroke={C.ink} strokeWidth={2.2} pointerEvents="none" />

                  <g data-notebook-interactive="true">
                    {state.den.map((c, idx) => {
                      const { x: cx, w } = denLayout[idx]!;
                      const isSel = state.sel?.side === "den" && state.sel.idx === idx;
                      const col = chipColor(c.b);
                      return (
                        <g
                          key={`d-${idx}-${c.b}`}
                          role="button"
                          tabIndex={c.gone ? -1 : 0}
                          aria-label={`Denominador factor ${c.b}${c.gone ? ", tachado" : ""}`}
                          style={{ cursor: c.gone ? "default" : "pointer" }}
                          opacity={c.gone ? 0.25 : 1}
                          onClick={() => setState((s) => pickDenOp4(s, idx))}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setState((s) => pickDenOp4(s, idx));
                            }
                          }}
                        >
                          <rect
                            x={cx}
                            y={172}
                            width={w}
                            height={46}
                            rx={8}
                            fill={isSel ? `${col}36` : `${col}1c`}
                            stroke={isSel ? C.ink : col}
                            strokeWidth={isSel ? 2.6 : 1.8}
                          />
                          <text x={cx + w / 2} y={201} textAnchor="middle" fontSize={18} fontWeight={600} fill={col} pointerEvents="none">
                            {c.b}
                          </text>
                          {c.gone && (
                            <line x1={cx + 5} y1={212} x2={cx + w - 5} y2={178} stroke={INK.red} strokeWidth={2.5} pointerEvents="none" />
                          )}
                        </g>
                      );
                    })}
                  </g>

                  <text x={256} y={276} textAnchor="middle" fontSize={17} fontWeight={600} fill={solved ? C.tangent : C.muted} pointerEvents="none">
                    {solved ? "= −2xy" : "Simplifica todos los factores del denominador"}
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
