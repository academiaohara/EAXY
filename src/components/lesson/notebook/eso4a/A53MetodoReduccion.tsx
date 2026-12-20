"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

import { hsub } from "../svg-sub";
const K_MIN = -7;
const K_MAX = 7;
const XY_MIN = 0;
const XY_MAX = 6;

const LEFT = 104;
const RIGHT = 442;
const xK = (v: number) => LEFT + ((v - K_MIN) / (K_MAX - K_MIN)) * (RIGHT - LEFT);
const xSol = (v: number) => LEFT + ((v - XY_MIN) / (XY_MAX - XY_MIN)) * (RIGHT - LEFT);
const STEP_K = (RIGHT - LEFT) / (K_MAX - K_MIN);
const STEP_XY = (RIGHT - LEFT) / (XY_MAX - XY_MIN);

export type ReductionState = {
  k1: number;
  k2: number;
  x: number;
  y: number;
  checked: boolean;
};

const INITIAL: ReductionState = {
  k1: 1,
  k2: 1,
  x: 0,
  y: 0,
  checked: false,
};

const validate = (raw: unknown): ReductionState => {
  const s = (raw ?? {}) as Partial<ReductionState>;
  return {
    k1: Math.round(num(s.k1, INITIAL.k1, K_MIN, K_MAX)),
    k2: Math.round(num(s.k2, INITIAL.k2, K_MIN, K_MAX)),
    x: Math.round(num(s.x, INITIAL.x, XY_MIN, XY_MAX)),
    y: Math.round(num(s.y, INITIAL.y, XY_MIN, XY_MAX)),
    checked: s.checked === true,
  };
};

function fmtTerm(coef: number, variable: string, first: boolean): string {
  if (coef === 0) return first ? `0${variable}` : ` + 0${variable}`;
  const abs = Math.abs(coef);
  const mag = abs === 1 ? variable : `${es(abs)}${variable}`;
  if (first) return coef < 0 ? `−${mag}` : mag;
  return coef < 0 ? ` − ${mag}` : ` + ${mag}`;
}

/**
 * Validador puro del reto de A53 (método de reducción):
 * Sistema: 7x + 2y = 25 y 3x − 5y = −1.
 * Primero exige multiplicadores k1, k2 ≠ 0 que cancelen x (7·k1 + 3·k2 = 0)
 * o y (2·k1 − 5·k2 = 0), y después exige situar la solución exacta (x = 3, y = 2).
 */
export function checkReduction4Eso(k1: number, k2: number, x: number, y: number) {
  if (k1 === 0 || k2 === 0) {
    return {
      ok: false,
      message: "Ningún multiplicador puede ser 0: multiplicar por 0 hace desaparecer la ecuación entera.",
    };
  }
  const sumX = 7 * k1 + 3 * k2;
  const sumY = 2 * k1 - 5 * k2;
  const sumRhs = 25 * k1 - k2;

  if (sumX !== 0 && sumY !== 0) {
    return {
      ok: false,
      message: `Con k₁ = ${es(k1)} y k₂ = ${es(k2)}, la suma da ${fmtTerm(sumX, "x", true)}${fmtTerm(sumY, "y", false)} = ${es(sumRhs)}: ninguna incógnita se cancela. Busca coeficientes opuestos (por ejemplo, k₁ = 5 y k₂ = 2).`,
    };
  }

  const eq1 = 7 * x + 2 * y;
  const eq2 = 3 * x - 5 * y;
  if (eq1 !== 25) {
    return {
      ok: false,
      message: `Ya has cancelado una incógnita, pero con x = ${es(x)} e y = ${es(y)}, la 1.ª ecuación vale 7·${es(x)} + 2·${es(y)} = ${es(eq1)} en lugar de 25.`,
    };
  }
  if (eq2 !== -1) {
    return {
      ok: false,
      message: `Cumples 7x + 2y = 25, pero 3·${es(x)} − 5·${es(y)} = ${es(eq2)} en lugar de −1.`,
    };
  }

  return {
    ok: true,
    message: `Conseguido: con k₁ = ${es(k1)} y k₂ = ${es(k2)} se cancela ${sumY === 0 ? "y" : "x"}, y la solución es x = 3, y = 2.`,
  };
}

export default function A53MetodoReduccion() {
  const [state, setState] = useNotebookState("n4a-53", INITIAL, validate);
  const result = state.checked ? checkReduction4Eso(state.k1, state.k2, state.x, state.y) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Sumar para eliminar una incógnita",
      beats: 3,
      tutor: {
        say: ["Multiplicamos las ecuaciones para conseguir coeficientes opuestos en una incógnita y sumamos miembro a miembro."],
        doubts: [
          {
            id: "por-que-sumar",
            label: "¿Por qué se pueden sumar dos ecuaciones?",
            message: "Porque si A = B y C = D, entonces A + C = B + D sigue siendo una igualdad verdadera.",
          },
        ],
      },
    },
    {
      title: "Multiplicadores con el m.c.m.",
      beats: 3,
      tutor: {
        say: ["Cuando ningún coeficiente es múltiplo del otro, multiplica las dos ecuaciones buscando el m.c.m. con signos opuestos."],
        doubts: [
          {
            id: "fraccion",
            label: "¿Y si la primera incógnita sale fracción?",
            message: "En vez de sustituir esa fracción, aplica reducción otra vez sobre el sistema original para hallar la otra incógnita.",
          },
        ],
      },
    },
    {
      title: "Cuando desaparecen las dos letras",
      beats: 3,
      tutor: {
        say: ["Si al sumar se anulan x e y a la vez, queda una igualdad numérica que decide si hay 0 o infinitas soluciones."],
        doubts: [
          {
            id: "cero-igual",
            label: "¿Cómo distingo 0 soluciones de infinitas?",
            message: "Si queda una falsedad (0 = −6), no hay solución (rectas paralelas). Si queda 0 = 0, hay infinitas (coincidentes).",
          },
        ],
      },
    },
    {
      title: "Reto: aplica la reducción",
      done: solved,
      tutor: {
        say: ["Ajusta k₁ y k₂ para cancelar una incógnita al sumar y sitúa después la solución (x, y)."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Para eliminar y en 7x + 2y = 25 y 3x − 5y = −1, toma k₁ = 5 y k₂ = 2: queda 41x = 123, luego x = 3.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-53"
      title="Método de reducción"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; coeficientes opuestos">Sumar para eliminar una incógnita</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si una incógnita tiene coeficientes <strong>opuestos</strong>, al sumar las dos ecuaciones desaparece:
                  </p>
                  <Formula tex="\begin{cases} 3x - 5y = 1 \\ x + 2y = 15 \end{cases}" />
                  <Reveal at={1} beat={beat}>
                    <p>Multiplicamos la 2.ª por <strong>−3</strong> para igualar con signo contrario la <strong>x</strong>:</p>
                    <Formula tex="\begin{array}{r} 3x - 5y = \phantom{-}1 \\ -3x - 6y = -45 \\ \hline -11y = -44 \end{array} \;\Rightarrow\; y = 4" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Sustituyendo en x + 2y = 15: x = 15 − 8 = 7. Comprobación: 3 · 7 − 5 · 4 = 1 ✓.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Suma vertical por reducción en 3x - 5y = 1 y x + 2y = 15">
                    <rect x={44} y={28} width={392} height={74} rx={8} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={1.5} />
                    <text x={64} y={56} fontSize={15} fill={C.curve}>
                      1.ª ecuación:  3x − 5y = 1
                    </text>
                    <text x={64} y={84} fontSize={15} fill={C.point}>
                      2.ª ecuación:   x + 2y = 15  {beat >= 1 ? "→ ×(−3)" : ""}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={44} y={118} width={392} height={96} rx={8} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={72} y={146} fontSize={15} fill={C.curve}>
                          +3x   −   5y   =     1
                        </text>
                        <text x={72} y={172} fontSize={15} fill={C.point}>
                          −3x   −   6y   =   −45
                        </text>
                        <line x1={64} y1={182} x2={340} y2={182} stroke={C.ink} strokeWidth={1.5} />
                        <line x1={70} y1={132} x2={104} y2={176} stroke={INK.red} strokeWidth={2} />
                        <text x={72} y={204} fontSize={15} fontWeight={600} fill={C.tangent}>
                          0x    −  11y   =   −44   →   y = 4
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={44} y={232} width={392} height={58} rx={8} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={1.7} />
                        <text x={240} y={257} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                          x + 2 · 4 = 15  →  x = 7
                        </text>
                        <text x={240} y={278} textAnchor="middle" fontSize={13} fill={C.tangent}>
                          Solución única: (7, 4) ✓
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
              <PageHeading eyebrow="Explicar; doble reducción">Multiplicadores con el m.c.m.</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si ningún coeficiente es múltiplo del otro, igualamos al <strong>m.c.m.</strong> multiplicando las dos ecuaciones:
                  </p>
                  <Formula tex="\begin{cases} 8x + 11y = -18 \\ 12x + 7y = -8 \end{cases}" />
                  <Reveal at={1} beat={beat}>
                    <p>Para eliminar <strong>y</strong> (m.c.m. = 77), multiplicamos por <strong>7</strong> y por <strong>−11</strong>:</p>
                    <Formula tex="56x - 132x = -126 + 88 \;\Rightarrow\; -76x = -38 \;\Rightarrow\; x = \frac{1}{2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Multiplica también el término independiente: olvidar −18 · 7 o −8 · (−11) falsea la suma. Repetir reducción en x (×3 y ×(−2)) da y = −2.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Doble reducción para 8x + 11y = -18 y 12x + 7y = -8">
                    <rect x={36} y={24} width={408} height={60} rx={8} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={1.5} />
                    <text x={54} y={50} fontSize={14} fontWeight={600} fill={C.curve}>
                      Sistema: 8x + 11y = −18  y  12x + 7y = −8
                    </text>
                    <text x={54} y={72} fontSize={13} fill={C.muted}>
                      m.c.m.(11, 7) = 77 (para y)  ·  m.c.m.(8, 12) = 24 (para x)
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={36} y={98} width={408} height={86} rx={8} fill={`${C.point}14`} stroke={C.point} strokeWidth={1.6} />
                        <text x={54} y={122} fontSize={13} fontWeight={600} fill={C.point}>
                          1.ª reducción (eliminar y: ×7 y ×(−11))
                        </text>
                        <text x={54} y={145} fontSize={14} fill={C.ink}>
                          56x + 77y = −126   y   −132x − 77y = +88
                        </text>
                        <text x={54} y={170} fontSize={14} fontWeight={600} fill={C.tangent}>
                          Suma: −76x = −38  →  x = 1/2
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={36} y={198} width={408} height={92} rx={8} fill={`${C.tangent}1a`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={54} y={222} fontSize={13} fontWeight={600} fill={C.tangent}>
                          2.ª reducción (eliminar x: ×3 y ×(−2), sin operar fracciones)
                        </text>
                        <text x={54} y={246} fontSize={14} fill={C.ink}>
                          24x + 33y = −54   y   −24x − 14y = +16
                        </text>
                        <text x={54} y={272} fontSize={14} fontWeight={600} fill={C.tangent}>
                          Suma: 19y = −38  →  y = −2   (solución: (1/2, −2) ✓)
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
              <PageHeading eyebrow="Explicar; interpretación gráfica">Cuando desaparecen las dos letras</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Al reducir puede ocurrir que se anulen <strong>x</strong> e <strong>y</strong> a la vez:</p>
                  <Formula tex="\begin{cases} x + 2y = 4 \\ 2x + 4y = 2 \end{cases}" />
                  <Reveal at={1} beat={beat}>
                    <p>Multiplicamos la 1.ª por <strong>−2</strong> y sumamos:</p>
                    <Formula tex="-2x - 4y + 2x + 4y = -8 + 2 \;\Rightarrow\; 0 = -6" />
                    <Note tone="red">
                      0 = −6 es falso: sistema <strong>incompatible</strong> (0 soluciones, rectas paralelas).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Si hubiese quedado 0 = 0 (identidad), sería <strong>compatible indeterminado</strong>: rectas coincidentes e infinitas soluciones.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Rectas paralelas sin punto de corte en x + 2y = 4 y 2x + 4y = 2" xMin={-2} xMax={6} yMin={-2} yMax={5}>
                    {(plot) => (
                      <>
                        <Line plot={plot} through={[0, 2]} slope={-0.5} color={C.curve} />
                        <Line plot={plot} through={[0, 0.5]} slope={-0.5} color={INK.red} dashed />
                        <text x={plot.x(3.2)} y={plot.y(1.85)} fontSize={13} fontWeight={600} fill={C.curve} pointerEvents="none">
                          x + 2y = 4
                        </text>
                        <text x={plot.x(2.1)} y={plot.y(-1.15)} fontSize={13} fontWeight={600} fill={INK.red} pointerEvents="none">
                          2x + 4y = 2
                        </text>
                        {beat >= 1 && (
                          <g pointerEvents="none">
                            <rect x={plot.left + 14} y={plot.top + 8} width={218} height={30} rx={6} fill="#ffffffeb" stroke={INK.red} strokeWidth={1.4} />
                            <text x={plot.left + 24} y={plot.top + 28} fontSize={13} fontWeight={600} fill={INK.red}>
                              0 = −6 → rectas paralelas
                            </text>
                          </g>
                        )}
                      </>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        const k1 = state.k1;
        const k2 = state.k2;
        const a1 = 7 * k1;
        const b1 = 2 * k1;
        const c1 = 25 * k1;
        const a2 = 3 * k2;
        const b2 = -5 * k2;
        const c2 = -1 * k2;
        const sumX = a1 + a2;
        const sumY = b1 + b2;
        const sumRhs = c1 + c2;
        const multOk = k1 !== 0 && k2 !== 0 && (sumX === 0 || sumY === 0);
        const eq1 = 7 * state.x + 2 * state.y;
        const eq2 = 3 * state.x - 5 * state.y;
        const solOk = eq1 === 25 && eq2 === -1;
        const multColor = solved || multOk ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Aplica la reducción</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Resuelve el sistema eligiendo multiplicadores <strong>k₁</strong> y <strong>k₂</strong> que cancelen una incógnita y ajustando después <strong>x</strong> e <strong>y</strong>:
                </p>
                <Formula tex="\begin{cases} 7x + 2y = 25 \\ 3x - 5y = -1 \end{cases}" />
                <Note tone="blue">
                  k₁ = {es(k1)}; k₂ = {es(k2)}; x = {es(state.x)}; y = {es(state.y)}
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: multiplicadores k1, k2 y solución x, y por reducción">
                  {/* Escala k1 */}
                  <g pointerEvents="none">
                    <text x={22} y={40} fontSize={13} fontWeight={600} fill={C.curve}>
                      {hsub("k₁ = ")}{es(k1)}
                    </text>
                    <line x1={LEFT} y1={36} x2={RIGHT} y2={36} stroke="#cbd5e1" strokeWidth={2} />
                    {[-7, -5, -3, 0, 3, 5, 7].map((v) => (
                      <g key={`k1-${v}`}>
                        <line x1={xK(v)} y1={30} x2={xK(v)} y2={42} stroke={C.muted} strokeWidth={1.2} />
                        <text x={xK(v)} y={55} textAnchor="middle" fontSize={10} fill={C.muted}>
                          {es(v)}
                        </text>
                      </g>
                    ))}
                  </g>
                  <DraggablePoint
                    x={xK(k1)}
                    y={36}
                    label="Multiplicador k1 de la primera ecuación"
                    color={multOk ? C.tangent : C.curve}
                    step={STEP_K}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        k1: Math.max(K_MIN, Math.min(K_MAX, Math.round(K_MIN + ((mx - LEFT) / (RIGHT - LEFT)) * (K_MAX - K_MIN)))),
                        checked: false,
                      }))
                    }
                  />

                  {/* Escala k2 */}
                  <g pointerEvents="none">
                    <text x={22} y={84} fontSize={13} fontWeight={600} fill={C.point}>
                      {hsub("k₂ = ")}{es(k2)}
                    </text>
                    <line x1={LEFT} y1={80} x2={RIGHT} y2={80} stroke="#cbd5e1" strokeWidth={2} />
                    {[-7, -5, -3, 0, 3, 5, 7].map((v) => (
                      <g key={`k2-${v}`}>
                        <line x1={xK(v)} y1={74} x2={xK(v)} y2={86} stroke={C.muted} strokeWidth={1.2} />
                        <text x={xK(v)} y={99} textAnchor="middle" fontSize={10} fill={C.muted}>
                          {es(v)}
                        </text>
                      </g>
                    ))}
                  </g>
                  <DraggablePoint
                    x={xK(k2)}
                    y={80}
                    label="Multiplicador k2 de la segunda ecuación"
                    color={multOk ? C.tangent : C.point}
                    step={STEP_K}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        k2: Math.max(K_MIN, Math.min(K_MAX, Math.round(K_MIN + ((mx - LEFT) / (RIGHT - LEFT)) * (K_MAX - K_MIN)))),
                        checked: false,
                      }))
                    }
                  />

                  {/* Tarjeta de suma en vivo */}
                  <g pointerEvents="none">
                    <rect x={28} y={112} width={424} height={82} rx={8} fill={`${multColor}14`} stroke={multColor} strokeWidth={1.6} />
                    <text x={44} y={133} fontSize={13} fill={C.curve}>
                      {hsub("k₁·(1.ª): ")}{fmtTerm(a1, "x", true)}{fmtTerm(b1, "y", false)} = {es(c1)}
                    </text>
                    <text x={44} y={154} fontSize={13} fill={C.point}>
                      {hsub("k₂·(2.ª): ")}{fmtTerm(a2, "x", true)}{fmtTerm(b2, "y", false)} = {es(c2)}
                    </text>
                    <line x1={44} y1={163} x2={436} y2={163} stroke={multColor} strokeWidth={1.2} />
                    <text x={44} y={183} fontSize={14} fontWeight={600} fill={multColor}>
                      Suma: {fmtTerm(sumX, "x", true)}{fmtTerm(sumY, "y", false)} = {es(sumRhs)} {multOk ? "✓" : "(busca 0x o 0y)"}
                    </text>
                  </g>

                  {/* Escala x */}
                  <g pointerEvents="none">
                    <text x={22} y={228} fontSize={13} fontWeight={600} fill={solOk ? C.tangent : C.curve}>
                      x = {es(state.x)}
                    </text>
                    <line x1={LEFT} y1={224} x2={RIGHT} y2={224} stroke="#cbd5e1" strokeWidth={2} />
                    {[0, 1, 2, 3, 4, 5, 6].map((v) => (
                      <g key={`sx-${v}`}>
                        <line x1={xSol(v)} y1={218} x2={xSol(v)} y2={230} stroke={C.muted} strokeWidth={1.2} />
                        <text x={xSol(v)} y={244} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {es(v)}
                        </text>
                      </g>
                    ))}
                  </g>
                  <DraggablePoint
                    x={xSol(state.x)}
                    y={224}
                    label="Valor de x"
                    color={solOk ? C.tangent : C.curve}
                    step={STEP_XY}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        x: Math.max(XY_MIN, Math.min(XY_MAX, Math.round(XY_MIN + ((mx - LEFT) / (RIGHT - LEFT)) * (XY_MAX - XY_MIN)))),
                        checked: false,
                      }))
                    }
                  />

                  {/* Escala y */}
                  <g pointerEvents="none">
                    <text x={22} y={276} fontSize={13} fontWeight={600} fill={solOk ? C.tangent : C.point}>
                      y = {es(state.y)}
                    </text>
                    <line x1={LEFT} y1={272} x2={RIGHT} y2={272} stroke="#cbd5e1" strokeWidth={2} />
                    {[0, 1, 2, 3, 4, 5, 6].map((v) => (
                      <g key={`sy-${v}`}>
                        <line x1={xSol(v)} y1={266} x2={xSol(v)} y2={278} stroke={C.muted} strokeWidth={1.2} />
                        <text x={xSol(v)} y={292} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {es(v)}
                        </text>
                      </g>
                    ))}
                    <text x={260} y={311} textAnchor="middle" fontSize={12} fill={solOk ? C.tangent : C.muted}>
                      7x + 2y = {es(eq1)} (meta 25) · 3x − 5y = {es(eq2)} (meta −1)
                    </text>
                  </g>
                  <DraggablePoint
                    x={xSol(state.y)}
                    y={272}
                    label="Valor de y"
                    color={solOk ? C.tangent : C.point}
                    step={STEP_XY}
                    onMove={(mx) =>
                      setState((s) => ({
                        ...s,
                        y: Math.max(XY_MIN, Math.min(XY_MAX, Math.round(XY_MIN + ((mx - LEFT) / (RIGHT - LEFT)) * (XY_MAX - XY_MIN)))),
                        checked: false,
                      }))
                    }
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
