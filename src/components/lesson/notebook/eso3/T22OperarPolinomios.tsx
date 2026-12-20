"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

import { hsub } from "../svg-sub";
/** Formatea un polinomio c2·x² + c1·x + c0 en notación española. */
export function formatPoly3(c2: number, c1: number, c0: number) {
  const parts: string[] = [];
  const push = (coef: number, lit: string) => {
    if (coef === 0) return;
    const abs = Math.abs(coef);
    const numTxt = lit === "" || abs !== 1 ? String(abs) : "";
    const body = `${numTxt}${lit}`;
    if (parts.length === 0) {
      parts.push(coef < 0 ? `−${body}` : body);
    } else {
      parts.push(coef < 0 ? `− ${body}` : `+ ${body}`);
    }
  };
  push(c2, "x²");
  push(c1, "x");
  push(c0, "");
  return parts.length > 0 ? parts.join(" ") : "0";
}

const BAR_MIN = -5;
const BAR_MAX = 7;
const BAR_ZERO = 236;
const BAR_STEP = 9;
const colX = (i: number) => 114 + i * 126;
const yBar = (v: number) => BAR_ZERO - v * BAR_STEP;

type State = { c2: number; c1: number; c0: number; checked: boolean };
const INITIAL: State = { c2: 1, c1: 1, c0: 1, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    c2: Math.round(num(s.c2, INITIAL.c2, BAR_MIN, BAR_MAX)),
    c1: Math.round(num(s.c1, INITIAL.c1, BAR_MIN, BAR_MAX)),
    c0: Math.round(num(s.c0, INITIAL.c0, BAR_MIN, BAR_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Reto: desarrollar y reducir (2x − 1)(x + 3) = 2x² + 5x − 3.
 */
export function checkPolyProduct3(c2: number, c1: number, c0: number) {
  if (c2 !== 2) {
    return {
      ok: false,
      message: `El coeficiente de x² es ${es(c2)}, pero 2x · x = 2x² (coeficiente 2).`,
    };
  }
  if (c1 !== 5) {
    return {
      ok: false,
      message: `En x tienes 2x · 3 + (−1) · x = 6x − x = 5x, pero marcas ${es(c1)}x.`,
    };
  }
  if (c0 !== -3) {
    return {
      ok: false,
      message: `El término independiente es (−1) · (+3) = −3, y marcas ${es(c0)}.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: (2x − 1)(x + 3) = 2x² + 6x − x − 3 = 2x² + 5x − 3.",
  };
}

export default function T22OperarPolinomios() {
  const [state, setState] = useNotebookState("n3e-22", INITIAL, validate);
  const result = state.checked ? checkPolyProduct3(state.c2, state.c1, state.c0) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Sumar y restar polinomios",
      beats: 3,
      tutor: {
        say: ["Alinea cada grado en su columna y recuerda que restar un polinomio cambia el signo a todos sus términos."],
        doubts: [
          {
            id: "signo-menos",
            label: "¿Por qué cambia el último signo en A − B?",
            message: "Porque el menos delante del paréntesis afecta a cada sumando de B: −(x³ + 2x² − 11) = −x³ − 2x² + 11.",
          },
        ],
      },
    },
    {
      title: "Monomio por polinomio",
      beats: 3,
      tutor: {
        say: ["Multiplica el monomio por cada término del polinomio aplicando la propiedad distributiva."],
        doubts: [
          {
            id: "signos",
            label: "¿Qué pasa si el monomio de fuera es negativo?",
            message: "Multiplica también los signos: (−7x⁵) · (−3x) = +21x⁶.",
          },
        ],
      },
    },
    {
      title: "Polinomio por polinomio",
      beats: 3,
      tutor: {
        say: ["Multiplica cada término del primer polinomio por todos los del segundo y reduce los semejantes."],
        doubts: [
          {
            id: "cuantos",
            label: "¿Cuántos productos salen antes de reducir?",
            message: "Si el primer polinomio tiene 2 términos y el segundo tiene 2, salen 2 · 2 = 4 productos parciales.",
          },
        ],
      },
    },
    {
      title: "Reto: desarrolla (2x − 1)(x + 3)",
      done: solved,
      tutor: {
        say: ["Lee los cuatro productos parciales de la tabla y ajusta las barras para obtener el polinomio reducido."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Los productos son 2x², +6x, −x y −3. Al sumar los dos términos centrales en x queda 6x − x = 5x.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-22"
      title="Operar con polinomios"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; columnas y opuesto">Sumar y restar polinomios</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Con <strong>A = 6x² − 4x + 1</strong> y <strong>B = x³ + 2x² − 11</strong>, agrupamos los términos del mismo grado:
                  </p>
                  <Formula tex="A + B = x^3 + 8x^2 - 4x - 10" />
                  <Reveal at={1} beat={beat}>
                    <p>Para restar A − B, sumamos el <strong>opuesto</strong> de B (cambiando todos sus signos):</p>
                    <Formula tex="-B = -x^3 - 2x^2 + 11" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="A - B = -x^3 + 4x^2 - 4x + 12" />
                    <Note tone="red">El menos afecta a todos los términos de B, no solo al primero.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Suma y resta en columnas de A = 6x² − 4x + 1 y B = x³ + 2x² − 11">
                    {["x³", "x²", "x", "1"].map((hdr, i) => (
                      <g key={hdr}>
                        <rect x={68 + i * 94} y={32} width={82} height={224} rx={8} fill="#f8fafc" stroke="#e3e5f3" strokeWidth={1.3} />
                        <text x={109 + i * 94} y={54} textAnchor="middle" fontSize={13} fill={C.muted}>
                          col. {hdr}
                        </text>
                      </g>
                    ))}
                    <text x={42} y={94} fontSize={16} fontWeight={600} fill={C.curve}>
                      A
                    </text>
                    {["0x³", "+6x²", "−4x", "+1"].map((t, i) => (
                      <text key={i} x={109 + i * 94} y={94} textAnchor="middle" fontSize={17} fill={i === 0 ? C.muted : C.curve}>
                        {t}
                      </text>
                    ))}

                    <text x={42} y={142} fontSize={16} fontWeight={600} fill={beat >= 1 ? C.point : C.ink}>
                      {beat >= 1 ? "−B" : "+B"}
                    </text>
                    {(beat >= 1 ? ["−x³", "−2x²", "0x", "+11"] : ["+x³", "+2x²", "0x", "−11"]).map((t, i) => (
                      <text key={i} x={109 + i * 94} y={142} textAnchor="middle" fontSize={17} fontWeight={beat >= 1 ? 600 : 400} fill={beat >= 1 ? C.point : C.ink}>
                        {t}
                      </text>
                    ))}

                    <line x1={38} y1={168} x2={446} y2={168} stroke={C.ink} strokeWidth={2} />

                    <text x={42} y={208} fontSize={15} fontWeight={700} fill={C.tangent}>
                      {beat >= 2 ? "A−B" : "A+B"}
                    </text>
                    {(beat >= 2 ? ["−x³", "+4x²", "−4x", "+12"] : ["x³", "+8x²", "−4x", "−10"]).map((t, i) => (
                      <text key={i} x={109 + i * 94} y={208} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.tangent}>
                        {t}
                      </text>
                    ))}

                    {beat >= 2 && (
                      <text x={240} y={288} textAnchor="middle" fontSize={14} fill={INK.red}>
                        Fíjate: +1 − (−11) = +1 + 11 = +12
                      </text>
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
              <PageHeading eyebrow="Explicar; propiedad distributiva">Monomio por polinomio</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Se multiplica el monomio por <strong>cada término</strong> del polinomio:
                  </p>
                  <Formula tex="2x(x^2 + 3x - 1) = 2x^3 + 6x^2 - 2x" />
                  <Reveal at={1} beat={beat}>
                    <p>En productos con grados altos:</p>
                    <Formula tex="(3x^2)(x^3 - 2x^2 - 1) = 3x^5 - 6x^4 - 3x^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con un monomio negativo cambia cada signo:</p>
                    <Formula tex="-7x^5(2x^2 - 3x - 1) = -14x^7 + 21x^6 + 7x^5" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Distributiva visual de 2x por x² + 3x − 1 y de −7x⁵">
                    <text x={44} y={42} fontSize={14} fill={C.curve}>
                      {hsub("Área repartida: 2x · (x² + 3x − 1)")}
                    </text>
                    {[
                      { w: 120, top: "x²", area: "2x³", col: C.curve, x: 94 },
                      { w: 120, top: "+3x", area: "+6x²", col: C.point, x: 214 },
                      { w: 96, top: "−1", area: "−2x", col: INK.red, x: 334 },
                    ].map((cell) => (
                      <g key={cell.top}>
                        <rect x={cell.x} y={66} width={cell.w} height={64} fill={`${cell.col}22`} stroke={cell.col} strokeWidth={1.8} />
                        <text x={cell.x + cell.w / 2} y={58} textAnchor="middle" fontSize={14} fill={cell.col}>
                          {cell.top}
                        </text>
                        <text x={cell.x + cell.w / 2} y={104} textAnchor="middle" fontSize={17} fontWeight={600} fill={cell.col}>
                          {cell.area}
                        </text>
                      </g>
                    ))}
                    <text x={82} y={104} textAnchor="end" fontSize={16} fontWeight={600} fill={C.ink}>
                      2x
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={64} y={158} width={352} height={42} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={240} y={184} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                          {hsub("3x² · (x³ − 2x² − 1) = 3x⁵ − 6x⁴ − 3x²")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={44} y={224} width={392} height={56} rx={9} fill={`${C.point}16`} stroke={C.point} strokeWidth={1.8} />
                        <text x={240} y={248} textAnchor="middle" fontSize={14} fill={C.point}>
                          {hsub("Regla de signos con −7x⁵:")}
                        </text>
                        <text x={240} y={269} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                          {hsub("−14x⁷ + 21x⁶ + 7x⁵")}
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
              <PageHeading eyebrow="Explicar; todos con todos">Polinomio por polinomio</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Cada término del primer factor multiplica a todos los del segundo. Para <strong>(2x² − 1)(3x + 4)</strong>:
                  </p>
                  <Formula tex="2x^2 \cdot 3x + 2x^2 \cdot 4 - 1 \cdot 3x - 1 \cdot 4" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="= 6x^3 + 8x^2 - 3x - 4" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si aparecen términos semejantes, se agrupan al final:</p>
                    <Formula tex="(x + 2)(x + 3) = x^2 + 3x + 2x + 6 = x^2 + 5x + 6" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla 2 por 2 de productos parciales para (2x² − 1)(3x + 4) y (x + 2)(x + 3)">
                    <text x={110} y={38} fontSize={14} fill={C.muted}>
                      {hsub("Tabla de (2x² − 1)(3x + 4):")}
                    </text>
                    <text x={210} y={62} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.curve}>
                      3x
                    </text>
                    <text x={338} y={62} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.curve}>
                      +4
                    </text>
                    <text x={132} y={100} textAnchor="end" fontSize={16} fontWeight={600} fill={C.point}>
                      {hsub("2x²")}
                    </text>
                    <text x={132} y={154} textAnchor="end" fontSize={16} fontWeight={600} fill={INK.red}>
                      −1
                    </text>

                    {[
                      { x: 148, y: 72, t: "6x³", col: C.curve },
                      { x: 276, y: 72, t: "+8x²", col: C.curve },
                      { x: 148, y: 126, t: "−3x", col: INK.red },
                      { x: 276, y: 126, t: "−4", col: INK.red },
                    ].map((c) => (
                      <g key={c.t}>
                        <rect x={c.x} y={c.y} width={124} height={46} rx={6} fill={`${c.col}1a`} stroke={c.col} strokeWidth={1.6} />
                        <text x={c.x + 62} y={c.y + 29} textAnchor="middle" fontSize={17} fontWeight={600} fill={c.col}>
                          {c.t}
                        </text>
                      </g>
                    ))}

                    {beat >= 1 && (
                      <text x={272} y={200} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.tangent}>
                        {hsub("= 6x³ + 8x² − 3x − 4")}
                      </text>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={68} y={224} width={344} height={60} rx={10} fill={`${C.point}14`} stroke={C.point} strokeWidth={1.6} />
                        <text x={240} y={248} textAnchor="middle" fontSize={14} fill={C.point}>
                          (x + 2)(x + 3) → 3x + 2x se reducen:
                        </text>
                        <text x={240} y={272} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.ink}>
                          {hsub("x² + 5x + 6")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const exprText = formatPoly3(state.c2, state.c1, state.c0);
        const bars = [
          { label: "x²", unit: "x²", val: state.c2, key: "c2" as const },
          { label: "x", unit: "x", val: state.c1, key: "c1" as const },
          { label: "1", unit: "", val: state.c0, key: "c0" as const },
        ];

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Desarrolla (2x − 1)(x + 3)</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Observa los cuatro productos parciales de <strong>(2x − 1)(x + 3)</strong> y arrastra las tres barras hasta formar el polinomio reducido.
                </p>
                <Note tone="blue">
                  Tu polinomio: <strong>{exprText}</strong>
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: tabla de (2x − 1)(x + 3) y barras para el polinomio reducido">
                  <g pointerEvents="none">
                    <text x={208} y={32} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                      x
                    </text>
                    <text x={324} y={32} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                      +3
                    </text>
                    <text x={136} y={64} textAnchor="end" fontSize={14} fontWeight={600} fill={C.point}>
                      2x
                    </text>
                    <text x={136} y={102} textAnchor="end" fontSize={14} fontWeight={600} fill={INK.red}>
                      −1
                    </text>
                    {[
                      { x: 152, y: 40, t: "2x²", col: C.curve },
                      { x: 268, y: 40, t: "+6x", col: C.curve },
                      { x: 152, y: 78, t: "−x", col: INK.red },
                      { x: 268, y: 78, t: "−3", col: INK.red },
                    ].map((cell) => (
                      <g key={cell.t}>
                        <rect x={cell.x} y={cell.y} width={112} height={34} rx={5} fill={`${cell.col}1a`} stroke={cell.col} strokeWidth={1.4} />
                        <text x={cell.x + 56} y={cell.y + 22} textAnchor="middle" fontSize={15} fontWeight={600} fill={cell.col}>
                          {cell.t}
                        </text>
                      </g>
                    ))}
                  </g>

                  <line x1={54} y1={BAR_ZERO} x2={436} y2={BAR_ZERO} stroke={C.ink} strokeOpacity={0.35} strokeWidth={1.6} pointerEvents="none" />
                  <text x={44} y={BAR_ZERO + 4} textAnchor="end" fontSize={12} fill={C.muted} pointerEvents="none">
                    0
                  </text>

                  {bars.map((bar, i) => {
                    const cx = colX(i);
                    const val = bar.val;
                    const topY = val >= 0 ? yBar(val) : BAR_ZERO;
                    const h = Math.abs(val) * BAR_STEP;
                    const col = solved ? C.tangent : val < 0 ? INK.red : C.curve;
                    return (
                      <g key={bar.label}>
                        <line x1={cx} y1={yBar(BAR_MAX)} x2={cx} y2={yBar(BAR_MIN)} stroke="#e3e5f3" strokeWidth={3} pointerEvents="none" />
                        <text x={cx} y={302} textAnchor="middle" fontSize={13} fill={C.muted} pointerEvents="none">
                          término {bar.label}
                        </text>
                        {h > 0 && (
                          <rect
                            x={cx - 18}
                            y={topY}
                            width={36}
                            height={h}
                            rx={4}
                            fill={`${col}38`}
                            stroke={col}
                            strokeWidth={1.6}
                            pointerEvents="none"
                          />
                        )}
                        <text
                          x={cx + 26}
                          y={yBar(val) + 5}
                          textAnchor="start"
                          fontSize={14}
                          fontWeight={600}
                          fill={col}
                          pointerEvents="none"
                        >
                          {val < 0 ? `−${-val}` : val}
                          {bar.unit}
                        </text>
                        <DraggablePoint
                          x={cx}
                          y={yBar(val)}
                          label={`Coeficiente de ${bar.label}`}
                          color={solved ? C.tangent : C.point}
                          step={BAR_STEP}
                          onMove={(_, py) => {
                            const nextVal = Math.max(BAR_MIN, Math.min(BAR_MAX, Math.round((BAR_ZERO - py) / BAR_STEP)));
                            setState((s) => ({
                              ...s,
                              [bar.key]: nextVal,
                              checked: false,
                            }));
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
