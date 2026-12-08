"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const PAQUETE_SRC = "/lesson/notebook/algebra-3eso/lote-paquetes.png";

function PaqueteFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 20} y={y - 12} width={40} height={24} rx={4} fill="#ecebfc" stroke={C.ink} strokeWidth={1.6} />
      <line x1={x} y1={y - 12} x2={x} y2={y + 12} stroke={C.curve} strokeWidth={2} />
      <line x1={x - 20} y1={y} x2={x + 20} y2={y} stroke={C.curve} strokeWidth={2} />
    </g>
  );
}

const MIN_K = 1;
const MAX_K = 9;
const BASE_Y = 232;
const STEP_H = 18;
const yFromK = (k: number) => BASE_Y - k * STEP_H;

type State = { k: number; expX: number; expY: number; checked: boolean };
const INITIAL: State = { k: 1, expX: 0, expY: 0, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    k: Math.round(num(s.k, INITIAL.k, MIN_K, MAX_K)),
    expX: Math.round(num(s.expX, INITIAL.expX, 0, 2)),
    expY: Math.round(num(s.expY, INITIAL.expY, 0, 2)),
    checked: s.checked === true,
  };
};

const fmtFactor = (k: number, expX: number, expY: number) => {
  const lx = expX === 0 ? "" : expX === 1 ? "x" : "x²";
  const ly = expY === 0 ? "" : expY === 1 ? "y" : "y²";
  const lit = `${lx}${ly}`;
  if (lit === "") return es(k);
  return k === 1 ? lit : `${es(k)}${lit}`;
};

/**
 * Reto: extraer el mayor factor común de 6x²y + 9xy² + 3xy = 3xy(2x + 3y + 1).
 */
export function checkCommonFactor3(k: number, expX: number, expY: number) {
  if (expX === 2) {
    return {
      ok: false,
      message: "En 9xy² y 3xy la x aparece con exponente 1: no puedes extraer x² como factor común.",
    };
  }
  if (expY === 2) {
    return {
      ok: false,
      message: "En 6x²y y 3xy la y aparece con exponente 1: no puedes extraer y² como factor común.",
    };
  }
  if (6 % k !== 0 || 9 % k !== 0 || 3 % k !== 0) {
    return {
      ok: false,
      message: `El número ${es(k)} no divide a la vez a 6, 9 y 3.`,
    };
  }
  if (k < 3) {
    return {
      ok: false,
      message: `Puedes sacar un número mayor: m.c.d.(6, 9, 3) = 3. Sube la altura hasta 3.`,
    };
  }
  if (expX === 0 || expY === 0) {
    const falta = expX === 0 && expY === 0 ? "x e y" : expX === 0 ? "x" : "y";
    return {
      ok: false,
      message: `Ya extrajiste el 3, pero ${falta} también se repite en los tres términos. Selecciónala abajo.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: m.c.d.(6, 9, 3) = 3 y las letras comunes son x e y con exponente 1 → 3xy(2x + 3y + 1).",
  };
}

export default function T23FactorComun() {
  const [state, setState] = useNotebookState("n3e-23", INITIAL, validate);
  const result = state.checked ? checkCommonFactor3(state.k, state.expX, state.expY) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La propiedad distributiva al revés",
      beats: 3,
      tutor: {
        say: ["Sacar factor común convierte una suma de productos con un factor repetido en un único producto."],
        doubts: [
          {
            id: "comprobar",
            label: "¿Cómo compruebo que el paréntesis está bien?",
            message: "Multiplica el factor común por cada término de dentro: debes recuperar la expresión original.",
          },
        ],
      },
    },
    {
      title: "Con varias letras y exponentes",
      beats: 3,
      tutor: {
        say: ["Solo salen las letras que aparecen en todos los términos, siempre con el menor exponente."],
        doubts: [
          {
            id: "queda-uno",
            label: "¿Qué queda si un término coincide con el factor común?",
            message: "Al dividirlo entre sí mismo resulta 1 (nunca 0): en xy + x² + x = x(y + x + 1).",
          },
        ],
      },
    },
    {
      title: "Para calcular con facilidad",
      beats: 3,
      tutor: {
        say: ["El factor común simplifica multiplicaciones y restas numéricas al instante."],
        doubts: [
          {
            id: "restas",
            label: "¿También sirve en restas?",
            message: "Sí: 25 · 13 − 25 · 3 = 25 · (13 − 3) = 25 · 10 = 250.",
          },
        ],
      },
    },
    {
      title: "Reto: factoriza 6x²y + 9xy² + 3xy",
      done: solved,
      tutor: {
        say: ["Ajusta la altura al m.c.d.(6, 9, 3) y selecciona las potencias comunes de x e y."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "El mayor divisor de 6, 9 y 3 es 3. Tanto x como y están en los tres términos con menor exponente 1.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-23"
      title="Extracción de factor común"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const gap = beat >= 1 ? 0 : 26;
          return (
            <>
              <PageHeading eyebrow="Explicar · recoger el factor repetido">La propiedad distributiva al revés</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La propiedad distributiva reparte un factor: <strong>a(b + c) = ab + ac</strong>. Leída al revés es la <strong>extracción de factor común</strong>:
                  </p>
                  <Formula tex="ab + ac = a(b + c)" />
                  <Reveal at={1} beat={beat}>
                    <p>Buscamos el m.c.d. de los coeficientes y dividimos cada término:</p>
                    <Formula tex="6x + 9 = 3(2x + 3)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si también se repite una letra:</p>
                    <Formula tex="4x^2 + 6x = 2x(2x + 3)" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos rectángulos de igual altura que se juntan sacando factor común">
                    <rect x={84} y={76} width={160} height={116} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2} />
                    <text x={164} y={140} textAnchor="middle" fontSize={20} fill={C.curve}>
                      {beat >= 2 ? "2x · 2x" : beat >= 1 ? "3 · 2x" : "a · b"}
                    </text>

                    <rect x={244 + gap} y={76} width={98} height={116} fill={`${C.point}22`} stroke={C.point} strokeWidth={2} />
                    <text x={293 + gap} y={140} textAnchor="middle" fontSize={20} fill={C.point}>
                      {beat >= 2 ? "2x · 3" : beat >= 1 ? "3 · 3" : "a · c"}
                    </text>

                    <text x={68} y={140} textAnchor="end" fontSize={19} fontWeight={600} fill={C.ink}>
                      {beat >= 2 ? "2x" : beat >= 1 ? "3" : "a"}
                    </text>
                    <text x={164} y={64} textAnchor="middle" fontSize={16} fill={C.curve}>
                      {beat >= 1 ? "2x" : "b"}
                    </text>
                    <text x={293 + gap} y={64} textAnchor="middle" fontSize={16} fill={C.point}>
                      {beat >= 1 ? "3" : "c"}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <path d="M84,208 V218 H342 V208" fill="none" stroke={C.tangent} strokeWidth={2} />
                        <text x={213} y={248} textAnchor="middle" fontSize={19} fontWeight={700} fill={C.tangent}>
                          {beat >= 2 ? "2x(2x + 3)" : "3(2x + 3)"}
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
              <PageHeading eyebrow="Explicar · menor exponente y el 1 que queda">Con varias letras</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Solo se extraen las letras que están en <strong>todos los términos</strong>, con el <strong>menor exponente</strong>:
                  </p>
                  <Formula tex="3x^2y + 6x^2z + 9xyz" />
                  <Reveal at={1} beat={beat}>
                    <p>El m.c.d. es 3 y la única letra común a los tres términos es x¹:</p>
                    <Formula tex="= 3x(xy + 2xz + 3yz)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Si un término coincide con el factor común, dentro del paréntesis queda un <strong>1</strong>: xy + x² + x = x(y + x + 1).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación de letras comunes en 3x²y + 6x²z + 9xyz y el término +1 en xy + x² + x">
                    {[
                      { label: "3x²y", parts: ["3", "x", "x", "y"], common: [true, true, false, false], y: 42 },
                      { label: "6x²z", parts: ["3", "2", "x", "x", "z"], common: [true, false, true, false, false], y: 92 },
                      { label: "9xyz", parts: ["3", "3", "x", "y", "z"], common: [true, false, true, false, false], y: 142 },
                    ].map((row) => (
                      <g key={row.label}>
                        <text x={42} y={row.y + 23} fontSize={14} fontWeight={600} fill={C.muted}>
                          {row.label}
                        </text>
                        {row.parts.map((p, idx) => {
                          const isCom = beat >= 1 && row.common[idx];
                          return (
                            <g key={idx}>
                              <rect
                                x={112 + idx * 54}
                                y={row.y}
                                width={44}
                                height={34}
                                rx={7}
                                fill={isCom ? `${C.tangent}2b` : `${C.curve}16`}
                                stroke={isCom ? C.tangent : C.curve}
                                strokeWidth={isCom ? 2.2 : 1.4}
                              />
                              <text
                                x={134 + idx * 54}
                                y={row.y + 23}
                                textAnchor="middle"
                                fontSize={16}
                                fontWeight={600}
                                fill={isCom ? C.tangent : C.curve}
                              >
                                {p}
                              </text>
                            </g>
                          );
                        })}
                      </g>
                    ))}

                    {beat >= 1 && (
                      <text x={240} y={208} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.tangent}>
                        y y z no están en los tres → solo sale 3x
                      </text>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={60} y={232} width={360} height={54} rx={9} fill={`${INK.red}14`} stroke={INK.red} strokeWidth={1.7} />
                        <text x={240} y={255} textAnchor="middle" fontSize={14} fill={INK.red}>
                          x : x = 1 (¡nunca desaparece!)
                        </text>
                        <text x={240} y={276} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.ink}>
                          xy + x² + x = x(y + x + 1)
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
              <PageHeading eyebrow="Explicar · simplificar operaciones">Para calcular con facilidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Sacar factor común convierte una suma de productos en un solo producto mucho más fácil de calcular:
                  </p>
                  <Formula tex="37 \cdot 8 + 37 \cdot 2" />
                  <Reveal at={1} beat={beat}>
                    <p>Sacamos el 37 como factor común y sumamos 8 + 2 = 10:</p>
                    <Formula tex="= 37 \cdot (8 + 2) = 37 \cdot 10 = 370" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Igual con una resta:</p>
                    <Formula tex="25 \cdot 13 - 25 \cdot 3 = 25 \cdot (13 - 3) = 250" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diez paquetes de 37 agrupados como 37 por (8 + 2) = 370">
                    <text x={44} y={46} fontSize={14} fill={C.curve}>
                      8 paquetes de 37 + 2 paquetes de 37
                    </text>
                    {Array.from({ length: 10 }, (_, i) => {
                      const x = 44 + (i % 5) * 78;
                      const y = 74 + Math.floor(i / 5) * 62;
                      const second = i >= 8;
                      return (
                        <g key={i}>
                          <Sketch src={PAQUETE_SRC} x={x + 24} y={y + 14} w={46} h={30} fallback={<PaqueteFallback x={x + 24} y={y + 14} />} />
                          <text x={x + 24} y={y + 40} textAnchor="middle" fontSize={12} fontWeight={600} fill={second ? C.point : C.curve}>
                            37
                          </text>
                        </g>
                      );
                    })}

                    {beat >= 1 && (
                      <g>
                        <rect x={44} y={206} width={384} height={42} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={236} y={232} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.tangent}>
                          37 · (8 + 2) = 37 · 10 = 370
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={236} y={282} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.point}>
                        25 · 13 − 25 · 3 = 25 · 10 = 250
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const dividesAll = 6 % state.k === 0 && 9 % state.k === 0 && 3 % state.k === 0 && state.expX <= 1 && state.expY <= 1;
        const hPx = state.k * STEP_H;
        const topY = yFromK(state.k);
        const col = solved ? C.tangent : dividesAll ? C.curve : INK.red;
        const factorTxt = fmtFactor(state.k, state.expX, state.expY);

        const q1 =
          6 % state.k === 0 && state.expX <= 1 && state.expY <= 1
            ? fmtFactor(6 / state.k, 2 - state.expX, 1 - state.expY)
            : "?";
        const q2 =
          9 % state.k === 0 && state.expX <= 1 && state.expY <= 1
            ? fmtFactor(9 / state.k, 1 - state.expX, 2 - state.expY)
            : "?";
        const q3 =
          3 % state.k === 0 && state.expX <= 1 && state.expY <= 1
            ? fmtFactor(3 / state.k, 1 - state.expX, 1 - state.expY)
            : "?";

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Factoriza 6x²y + 9xy² + 3xy</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Extrae el mayor factor común de <strong>6x²y + 9xy² + 3xy</strong>. Ajusta el factor numérico en la escala vertical y elige la potencia común de <strong>x</strong> y de <strong>y</strong>.
                </p>
                <Note tone="blue">
                  Factor elegido: <strong>{factorTxt}</strong> ·{" "}
                  {dividesAll ? `${factorTxt}(${q1} + ${q2} + ${q3})` : "no divide exactamente a los tres términos"}
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: rectángulos de 6x²y + 9xy² + 3xy con factor común ajustable">
                  <g pointerEvents="none">
                    <line x1={68} y1={yFromK(MAX_K)} x2={68} y2={BASE_Y} stroke={C.ink} strokeOpacity={0.3} strokeWidth={2} />
                    {[1, 3, 6, 9].map((tick) => (
                      <g key={tick}>
                        <line x1={62} y1={yFromK(tick)} x2={74} y2={yFromK(tick)} stroke={C.muted} strokeWidth={1.3} />
                        <text x={54} y={yFromK(tick) + 4} textAnchor="end" fontSize={12} fill={C.muted}>
                          {tick}
                        </text>
                      </g>
                    ))}
                  </g>

                  {[
                    { x: 96, w: 112, term: "6x²y", rem: q1 },
                    { x: 208, w: 128, term: "9xy²", rem: `+ ${q2}` },
                    { x: 336, w: 92, term: "3xy", rem: `+ ${q3}` },
                  ].map((box) => (
                    <g key={box.term} pointerEvents="none">
                      <rect
                        x={box.x}
                        y={topY}
                        width={box.w}
                        height={hPx}
                        fill={`${col}1c`}
                        stroke={col}
                        strokeWidth={2}
                        strokeDasharray={dividesAll ? undefined : "5 3"}
                      />
                      <text x={box.x + box.w / 2} y={topY - 10} textAnchor="middle" fontSize={15} fontWeight={600} fill={col}>
                        {box.rem}
                      </text>
                      {hPx >= 24 && (
                        <text x={box.x + box.w / 2} y={topY + hPx / 2 + 5} textAnchor="middle" fontSize={14} fill={C.ink}>
                          {box.term}
                        </text>
                      )}
                    </g>
                  ))}

                  <DraggablePoint
                    x={68}
                    y={topY}
                    label="Factor numérico común"
                    color={solved ? C.tangent : C.point}
                    step={STEP_H}
                    onMove={(_, py) => {
                      const nextK = Math.max(MIN_K, Math.min(MAX_K, Math.round((BASE_Y - py) / STEP_H)));
                      setState((s) => ({ ...s, k: nextK, checked: false }));
                    }}
                  />

                  <text x={40} y={268} fontSize={13} fill={C.muted} pointerEvents="none">
                    x común:
                  </text>
                  <g data-notebook-interactive="true">
                    {[
                      { exp: 0, label: "sin x", x: 108 },
                      { exp: 1, label: "x", x: 174 },
                      { exp: 2, label: "x²", x: 224 },
                    ].map((opt) => {
                      const active = state.expX === opt.exp;
                      const optCol = active ? (solved ? C.tangent : C.curve) : C.muted;
                      return (
                        <g
                          key={`x-${opt.exp}`}
                          role="button"
                          tabIndex={0}
                          aria-label={`Extraer ${opt.label}`}
                          style={{ cursor: "pointer" }}
                          onClick={() => setState((s) => ({ ...s, expX: opt.exp, checked: false }))}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setState((s) => ({ ...s, expX: opt.exp, checked: false }));
                            }
                          }}
                        >
                          <rect x={opt.x} y={248} width={opt.exp === 0 ? 58 : 42} height={28} rx={6} fill={active ? `${optCol}22` : "#ffffff"} stroke={optCol} strokeWidth={active ? 2 : 1.3} />
                          <text x={opt.x + (opt.exp === 0 ? 29 : 21)} y={267} textAnchor="middle" fontSize={13} fontWeight={active ? 700 : 500} fill={optCol} pointerEvents="none">
                            {opt.label}
                          </text>
                        </g>
                      );
                    })}
                  </g>

                  <text x={40} y={302} fontSize={13} fill={C.muted} pointerEvents="none">
                    y común:
                  </text>
                  <g data-notebook-interactive="true">
                    {[
                      { exp: 0, label: "sin y", x: 108 },
                      { exp: 1, label: "y", x: 174 },
                      { exp: 2, label: "y²", x: 224 },
                    ].map((opt) => {
                      const active = state.expY === opt.exp;
                      const optCol = active ? (solved ? C.tangent : C.point) : C.muted;
                      return (
                        <g
                          key={`y-${opt.exp}`}
                          role="button"
                          tabIndex={0}
                          aria-label={`Extraer ${opt.label}`}
                          style={{ cursor: "pointer" }}
                          onClick={() => setState((s) => ({ ...s, expY: opt.exp, checked: false }))}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setState((s) => ({ ...s, expY: opt.exp, checked: false }));
                            }
                          }}
                        >
                          <rect x={opt.x} y={282} width={opt.exp === 0 ? 58 : 42} height={28} rx={6} fill={active ? `${optCol}22` : "#ffffff"} stroke={optCol} strokeWidth={active ? 2 : 1.3} />
                          <text x={opt.x + (opt.exp === 0 ? 29 : 21)} y={301} textAnchor="middle" fontSize={13} fontWeight={active ? 700 : 500} fill={optCol} pointerEvents="none">
                            {opt.label}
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
