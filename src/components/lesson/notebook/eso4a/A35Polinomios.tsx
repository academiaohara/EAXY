"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback } from "../derivadas-1bach/shared";

import { hsub } from "../svg-sub";
const LATA_SRC = "/lesson/notebook/algebra-1-4esoa/lata-cilindro.png";

function LataFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 16} y={y - 18} width={32} height={36} fill="#dbeafe" stroke={C.ink} strokeWidth={1.6} />
      <ellipse cx={x} cy={y - 18} rx={16} ry={6} fill="#eff6ff" stroke={C.ink} strokeWidth={1.6} />
      <ellipse cx={x} cy={y + 18} rx={16} ry={6} fill="#bfdbfe" stroke={C.ink} strokeWidth={1.6} />
    </g>
  );
}

export type PolyTerm4 = { id: string; coef: number; deg: 0 | 1 | 2 | 3; gone: boolean };
export type Poly4State = {
  terms: PolyTerm4[];
  selIdx: number | null;
  chosenDeg: number | null;
  clashMsg: string | null;
  checked: boolean;
};

export const INITIAL_POLY4: Poly4State = {
  terms: [
    { id: "t1", coef: 4, deg: 3, gone: false },
    { id: "t2", coef: -2, deg: 2, gone: false },
    { id: "t3", coef: 5, deg: 1, gone: false },
    { id: "t4", coef: -4, deg: 3, gone: false },
    { id: "t5", coef: 5, deg: 2, gone: false },
    { id: "t6", coef: -2, deg: 1, gone: false },
    { id: "t7", coef: -3, deg: 0, gone: false },
  ],
  selIdx: null,
  chosenDeg: null,
  clashMsg: null,
  checked: false,
};

const validate = (raw: unknown): Poly4State => {
  const s = (raw ?? {}) as Partial<Poly4State>;
  if (!Array.isArray(s.terms) || s.terms.length !== INITIAL_POLY4.terms.length) return INITIAL_POLY4;
  const terms: PolyTerm4[] = [];
  for (let i = 0; i < INITIAL_POLY4.terms.length; i += 1) {
    const item = s.terms[i] as Partial<PolyTerm4> | undefined;
    const base = INITIAL_POLY4.terms[i]!;
    if (
      !item ||
      typeof item.coef !== "number" ||
      !Number.isInteger(item.coef) ||
      item.coef < -12 ||
      item.coef > 12 ||
      item.deg !== base.deg
    ) {
      return INITIAL_POLY4;
    }
    terms.push({ id: base.id, coef: item.coef, deg: base.deg, gone: item.gone === true });
  }
  const selIdx =
    typeof s.selIdx === "number" &&
    Number.isInteger(s.selIdx) &&
    s.selIdx >= 0 &&
    s.selIdx < terms.length &&
    !terms[s.selIdx]?.gone
      ? s.selIdx
      : null;
  const chosenDeg =
    typeof s.chosenDeg === "number" && Number.isInteger(s.chosenDeg) && s.chosenDeg >= 0 && s.chosenDeg <= 3
      ? s.chosenDeg
      : null;
  return { terms, selIdx, chosenDeg, clashMsg: null, checked: s.checked === true };
};

export function formatTerm4(coef: number, deg: 0 | 1 | 2 | 3, signed = true): string {
  const abs = Math.abs(coef);
  const lit = deg === 0 ? "" : deg === 1 ? "x" : deg === 2 ? "x²" : "x³";
  const body = lit === "" || abs !== 1 ? `${abs}${lit}` : lit;
  if (coef < 0) return `−${body}`;
  return signed ? `+${body}` : body;
}

export function formatActivePoly4(terms: PolyTerm4[]): string {
  const active = terms.filter((t) => !t.gone && t.coef !== 0);
  if (active.length === 0) return "0";
  return active
    .map((t, idx) => {
      const txt = formatTerm4(t.coef, t.deg, false);
      if (idx === 0) return txt;
      return t.coef < 0 ? `− ${txt.slice(1)}` : `+ ${txt}`;
    })
    .join(" ");
}

/**
 * Pulsa una tarjeta de término:
 * - si coincide en grado con la seleccionada, los suma (si dan 0 se anulan ambos);
 * - si no coincide en grado, muestra aviso y mantiene la selección limpia.
 */
export function pickTerm4(s: Poly4State, idx: number): Poly4State {
  const t = s.terms[idx];
  if (!t || t.gone) return s;
  if (s.selIdx === null) {
    return { ...s, selIdx: idx, clashMsg: null, checked: false };
  }
  if (s.selIdx === idx) {
    return { ...s, selIdx: null, clashMsg: null, checked: false };
  }
  const prev = s.terms[s.selIdx];
  if (!prev || prev.gone) {
    return { ...s, selIdx: idx, clashMsg: null, checked: false };
  }
  if (prev.deg !== t.deg) {
    return {
      ...s,
      selIdx: null,
      clashMsg: `${formatTerm4(prev.coef, prev.deg)} y ${formatTerm4(t.coef, t.deg)} no son semejantes (distinto grado).`,
      checked: false,
    };
  }
  const sum = prev.coef + t.coef;
  const firstIdx = s.selIdx;
  const nextTerms = s.terms.map((item, k) => {
    if (k === firstIdx) return sum === 0 ? { ...item, coef: 0, gone: true } : { ...item, coef: sum };
    if (k === idx) return { ...item, coef: 0, gone: true };
    return item;
  });
  return { ...s, terms: nextTerms, selIdx: null, clashMsg: null, checked: false };
}

export function pickDegree4(s: Poly4State, deg: number): Poly4State {
  return { ...s, chosenDeg: deg, clashMsg: null, checked: false };
}

/** Reto: reducir 4x³ − 2x² + 5x − 4x³ + 5x² − 2x − 3 = 3x² + 3x − 3 y marcar grado 2. */
export function checkPolinomioReduce4(s: Poly4State) {
  const active = s.terms.filter((t) => !t.gone && t.coef !== 0);
  const byDeg = new Map<number, number>();
  for (const t of active) {
    byDeg.set(t.deg, (byDeg.get(t.deg) ?? 0) + 1);
  }
  for (const [deg, count] of byDeg.entries()) {
    if (count > 1) {
      const label = deg === 0 ? "términos independientes" : deg === 1 ? "términos en x" : `términos en x${deg === 2 ? "²" : "³"}`;
      return {
        ok: false,
        message: `Todavía quedan ${count} ${label} sin agrupar. Pulsa los dos del mismo grado para reducirlos.`,
      };
    }
  }
  if (s.chosenDeg === null) {
    return {
      ok: false,
      message: "Ya está en forma reducida (3x² + 3x − 3). Falta marcar abajo cuál es su grado.",
    };
  }
  if (s.chosenDeg !== 2) {
    return {
      ok: false,
      message: `Has marcado grado ${es(s.chosenDeg)}, pero los términos en x³ se anularon (4x³ − 4x³ = 0). El mayor grado que queda es 2.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: al reducir 4x³ − 4x³ = 0 queda 3x² + 3x − 3, un polinomio de grado 2.",
  };
}

function termColor(deg: 0 | 1 | 2 | 3) {
  if (deg === 3) return INK.red;
  if (deg === 2) return C.curve;
  if (deg === 1) return C.point;
  return C.secant;
}

export default function A35Polinomios() {
  const [state, setState] = useNotebookState("n4a-35", INITIAL_POLY4, validate);
  const result = state.checked ? checkPolinomioReduce4(state) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Traducir enunciados a polinomios",
      beats: 3,
      tutor: {
        say: ["Traduce cada frase por partes y usa paréntesis cuando una operación afecte a todo lo anterior."],
        doubts: [
          {
            id: "doble",
            label: "¿Por qué 2(x − 1) y no 2x − 1?",
            message: "El doble de la edad del año pasado afecta a toda la edad de entonces (x − 1), no solo a x.",
          },
        ],
      },
    },
    {
      title: "Forma reducida y grado",
      beats: 3,
      tutor: {
        say: ["El grado de un polinomio se mira siempre después de reducir sus términos semejantes."],
        doubts: [
          {
            id: "anula",
            label: "¿Puede bajar el grado al reducir?",
            message: "Sí: si los términos de mayor exponente suman 0, desaparecen y el grado del polinomio baja.",
          },
        ],
      },
    },
    {
      title: "Polinomios con varias letras",
      beats: 3,
      tutor: {
        say: ["En un polinomio con varias letras, calcula el grado de cada monomio y quédate con el mayor."],
        doubts: [
          {
            id: "dos-letras",
            label: "¿Cuál es el grado de 3x³y³?",
            message: "Es la suma de exponentes del término: 3 + 3 = 6.",
          },
        ],
      },
    },
    {
      title: "Reto: reduce y halla el grado",
      done: solved,
      tutor: {
        say: ["Empareja términos del mismo grado para agruparlos o anularlos, y luego elige el grado del polinomio reducido."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Pulsa +4x³ y −4x³ para ver que se anulan. Reduce también x² y x, y marca grado 2.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-35"
      title="Polinomios: traducir, reducir y grado"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_POLY4)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; lenguaje algebraico">Del enunciado al lenguaje algebraico</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un <strong>polinomio</strong> es suma de monomios llamados términos. Sirven para traducir enunciados geométricos y numéricos:
                  </p>
                  <Formula tex="\text{Perímetro isósceles (lados } x,\, y,\, y\text{): } x + 2y" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      «El doble de la edad hace un año» es <strong>2(x − 1)</strong>, no 2x − 1: el paréntesis agrupa toda la resta.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\text{Área total cilindro (}h = 4\text{ m): } 2\pi r^2 + 8\pi r" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Traducción de enunciados: triángulo isósceles, paréntesis y cilindro">
                    <polygon points="84,110 132,36 180,110" fill={`${C.curve}18`} stroke={C.curve} strokeWidth={2} />
                    <text x={96} y={70} textAnchor="end" fontSize={14} fontWeight={600} fill={C.curve}>
                      y
                    </text>
                    <text x={168} y={70} textAnchor="start" fontSize={14} fontWeight={600} fill={C.curve}>
                      y
                    </text>
                    <text x={132} y={130} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>
                      x
                    </text>
                    <text x={312} y={80} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.ink}>
                      Perímetro = x + 2y
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={54} y={148} width={372} height={46} rx={9} fill={`${INK.red}14`} stroke={INK.red} strokeWidth={1.6} />
                        <text x={240} y={176} textAnchor="middle" fontSize={15} fontWeight={600} fill={INK.red}>
                          Doble de (x − 1): 2(x − 1) = 2x − 2  ≠  2x − 1
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={54} y={214} width={372} height={80} rx={10} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.7} />
                        <Sketch src={LATA_SRC} x={112} y={254} w={48} h={56} fallback={<LataFallback x={112} y={254} />} />
                        <text x={274} y={244} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                          Cilindro (radio r, h = 4 m): 2 bases + lateral
                        </text>
                        <text x={274} y={270} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.ink}>
                          {hsub("A = 2πr² + 2πr · 4 = 2πr² + 8πr")}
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
              <PageHeading eyebrow="Explicar; reducir antes de clasificar">Forma reducida y grado</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para escribir un polinomio en <strong>forma reducida</strong>, agrupamos sus términos semejantes y los ordenamos de mayor a menor grado:
                  </p>
                  <Formula tex="5x^2 + 4x^4 - 2x^2 - 3x^4 + 1 = x^4 + 3x^2 + 1" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      El <strong>grado</strong> es el mayor exponente de sus términos <strong>una vez reducido</strong>:
                    </p>
                    <Formula tex="7x^3 - 5x^2 + 3x^3 - 2x - 10x^3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="= -5x^2 - 2x \;\Rightarrow\; \text{grado } 2" />
                    <Note tone="red">No tiene grado 3 porque 7x³ + 3x³ − 10x³ = 0x³ se anula.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Anulación de los términos de grado 3 dejando grado 2">
                    <text x={52} y={42} fontSize={14} fill={C.muted}>
                      {hsub("Términos de grado 3 en 7x³ − 5x² + 3x³ − 2x − 10x³:")}
                    </text>
                    {[
                      { x: 52, t: "+7x³", col: C.curve },
                      { x: 184, t: "+3x³", col: C.curve },
                      { x: 316, t: "−10x³", col: INK.red },
                    ].map((b) => (
                      <g key={b.t}>
                        <rect x={b.x} y={56} width={114} height={46} rx={8} fill={`${b.col}1c`} stroke={b.col} strokeWidth={1.7} />
                        <text x={b.x + 57} y={85} textAnchor="middle" fontSize={18} fontWeight={600} fill={b.col}>
                          {b.t}
                        </text>
                      </g>
                    ))}

                    {beat >= 1 && (
                      <g>
                        <rect x={88} y={132} width={304} height={46} rx={9} fill={`${INK.red}14`} stroke={INK.red} strokeWidth={1.8} />
                        <text x={240} y={160} textAnchor="middle" fontSize={16} fontWeight={700} fill={INK.red}>
                          {hsub("(7 + 3 − 10)x³ = 0x³ → ¡desaparece!")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={96} y={208} width={288} height={68} rx={10} fill={`${C.tangent}1c`} stroke={C.tangent} strokeWidth={2} />
                        <text x={240} y={238} textAnchor="middle" fontSize={19} fontWeight={700} fill={C.tangent}>
                          {hsub("Reducido: −5x² − 2x")}
                        </text>
                        <text x={240} y={262} textAnchor="middle" fontSize={14} fill={C.ink}>
                          Grado 2 (no 3) · término independiente 0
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
              <PageHeading eyebrow="Explicar; polinomios con varias variables">Grado con dos letras</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Cuando un polinomio tiene dos o más letras, cada término tiene su propio grado (suma de exponentes):
                  </p>
                  <Formula tex="5xy^4 + 2y^2 + 3x^3y^3 - 2xy" />
                  <Reveal at={1} beat={beat}>
                    <p>Calculamos el grado de cada monomio por separado:</p>
                    <Formula tex="5xy^4 \to 5 \quad|\quad 2y^2 \to 2 \quad|\quad 3x^3y^3 \to 6 \quad|\quad -2xy \to 2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      El grado del polinomio es el <strong>mayor</strong> de todos: <strong>6</strong> (el término 3x³y³).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Grado de cada término en 5xy⁴ + 2y² + 3x³y³ − 2xy">
                    {[
                      { term: "5xy⁴", exp: "1 + 4", deg: 5, x: 52, col: C.curve, max: false },
                      { term: "+2y²", exp: "2", deg: 2, x: 152, col: C.muted, max: false },
                      { term: "+3x³y³", exp: "3 + 3", deg: 6, x: 252, col: C.tangent, max: true },
                      { term: "−2xy", exp: "1 + 1", deg: 2, x: 352, col: C.muted, max: false },
                    ].map((item) => (
                      <g key={item.term}>
                        <rect
                          x={item.x}
                          y={44}
                          width={88}
                          height={50}
                          rx={8}
                          fill={`${item.col}18`}
                          stroke={item.col}
                          strokeWidth={item.max && beat >= 2 ? 2.4 : 1.6}
                        />
                        <text x={item.x + 44} y={75} textAnchor="middle" fontSize={16} fontWeight={700} fill={item.col}>
                          {item.term}
                        </text>

                        {beat >= 1 && (
                          <g>
                            <rect
                              x={item.x + 16}
                              y={214 - item.deg * 16}
                              width={56}
                              height={item.deg * 16}
                              rx={5}
                              fill={item.max && beat >= 2 ? `${C.tangent}38` : `${item.col}24`}
                              stroke={item.col}
                              strokeWidth={1.6}
                            />
                            <text x={item.x + 44} y={204 - item.deg * 16} textAnchor="middle" fontSize={14} fontWeight={700} fill={item.col}>
                              {item.deg}
                            </text>
                            <text x={item.x + 44} y={234} textAnchor="middle" fontSize={12} fill={C.muted}>
                              ({item.exp})
                            </text>
                          </g>
                        )}
                      </g>
                    ))}

                    {beat >= 2 && (
                      <g>
                        <rect x={80} y={252} width={320} height={42} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={240} y={278} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.tangent}>
                          {hsub("Mayor grado = 6 (término 3x³y³)")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const exprText = formatActivePoly4(state.terms);
        const positions = [
          { x: 54, y: 56 },
          { x: 150, y: 56 },
          { x: 246, y: 56 },
          { x: 342, y: 56 },
          { x: 102, y: 120 },
          { x: 198, y: 120 },
          { x: 294, y: 120 },
        ];

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reduce y halla el grado</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Pulsa de dos en dos los términos <strong>semejantes</strong> para agruparlos (o anularlos si suman 0). Al terminar, pulsa el <strong>grado</strong> del polinomio reducido.
                </p>
                <Note tone="blue">
                  Expresión actual: <strong>{exprText}</strong>; Grado elegido: <strong>{state.chosenDeg ?? "—"}</strong>
                </Note>
                {state.clashMsg && <Note tone="red">{state.clashMsg}</Note>}
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: reducir términos semejantes de 4x³ − 2x² + 5x − 4x³ + 5x² − 2x − 3 y marcar su grado">
                  <text x={240} y={34} textAnchor="middle" fontSize={14} fill={C.muted} pointerEvents="none">
                    Pulsa dos tarjetas del mismo grado para sumarlas
                  </text>

                  <g data-notebook-interactive="true">
                    {state.terms.map((t, idx) => {
                      const pos = positions[idx]!;
                      const isSel = state.selIdx === idx;
                      const col = termColor(t.deg);
                      return (
                        <g
                          key={t.id}
                          role="button"
                          tabIndex={t.gone ? -1 : 0}
                          aria-label={`Término ${t.gone ? "anulado" : formatTerm4(t.coef, t.deg)}`}
                          style={{ cursor: t.gone ? "default" : "pointer" }}
                          opacity={t.gone ? 0.22 : 1}
                          onClick={() => setState((s) => pickTerm4(s, idx))}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setState((s) => pickTerm4(s, idx));
                            }
                          }}
                        >
                          <rect
                            x={pos.x}
                            y={pos.y}
                            width={84}
                            height={46}
                            rx={8}
                            fill={isSel ? `${col}36` : `${col}1c`}
                            stroke={isSel ? C.ink : col}
                            strokeWidth={isSel ? 2.6 : 1.7}
                          />
                          <text x={pos.x + 42} y={pos.y + 29} textAnchor="middle" fontSize={17} fontWeight={700} fill={col} pointerEvents="none">
                            {t.gone ? "0" : formatTerm4(t.coef, t.deg)}
                          </text>
                        </g>
                      );
                    })}
                  </g>

                  <line x1={54} y1={192} x2={426} y2={192} stroke="#cbd5e1" strokeWidth={1.5} pointerEvents="none" />
                  <text x={240} y={218} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink} pointerEvents="none">
                    Grado del polinomio reducido:
                  </text>

                  <g data-notebook-interactive="true">
                    {[0, 1, 2, 3].map((deg, idx) => {
                      const bx = 94 + idx * 78;
                      const active = state.chosenDeg === deg;
                      const col = solved && active ? C.tangent : C.point;
                      return (
                        <g
                          key={deg}
                          role="button"
                          tabIndex={0}
                          aria-label={`Grado ${deg}`}
                          style={{ cursor: "pointer" }}
                          onClick={() => setState((s) => pickDegree4(s, deg))}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setState((s) => pickDegree4(s, deg));
                            }
                          }}
                        >
                          <rect
                            x={bx}
                            y={234}
                            width={58}
                            height={44}
                            rx={9}
                            fill={active ? `${col}2e` : "#f8fafc"}
                            stroke={active ? col : "#94a3b8"}
                            strokeWidth={active ? 2.4 : 1.4}
                          />
                          <text x={bx + 29} y={262} textAnchor="middle" fontSize={18} fontWeight={700} fill={active ? col : C.ink} pointerEvents="none">
                            {deg}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
