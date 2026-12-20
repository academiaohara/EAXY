"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

import { hsub } from "../svg-sub";
const MIN_AB = 1;
const MAX_AB = 7;
const TRACK_X0 = 110;
const TRACK_STEP = 34;
const xTrack = (v: number) => TRACK_X0 + v * TRACK_STEP;

type State = { a: number; b: number; checked: boolean };
const INITIAL: State = { a: 4, b: 3, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    a: Math.round(num(s.a, INITIAL.a, MIN_AB, MAX_AB)),
    b: Math.round(num(s.b, INITIAL.b, MIN_AB, MAX_AB)),
    checked: s.checked === true,
  };
};

/**
 * Reto: construir un cuadrado de lado a + b con área total (a + b)² = 64,
 * a > b y doble producto 2ab = 24. Solución única entera: a = 6, b = 2.
 */
export function checkIdentitySquare3(a: number, b: number) {
  const side = a + b;
  const total = side * side;
  const dbl = 2 * a * b;
  if (total !== 64) {
    return {
      ok: false,
      message: `El lado actual es a + b = ${es(side)}, con área total ${es(total)} u² (debe ser 64 u², es decir, a + b = 8).`,
    };
  }
  if (dbl !== 24) {
    return {
      ok: false,
      message: `El lado ya suma 8 (área 64), pero los dos rectángulos suman 2ab = ${es(dbl)} u² y deben sumar 24 u².`,
    };
  }
  if (a <= b) {
    return {
      ok: false,
      message: `Cumples (a + b)² = 64 y 2ab = 24, pero se pide a > b (intercambia los valores de a y b).`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: con a = 6 y b = 2, (6 + 2)² = 6² + 2·6·2 + 2² = 36 + 24 + 4 = 64.",
  };
}

export default function T24IdentidadesNotables() {
  const [state, setState] = useNotebookState("n3e-24", INITIAL, validate);
  const result = state.checked ? checkIdentitySquare3(state.a, state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Cuadrado de una suma",
      beats: 3,
      tutor: {
        say: ["El cuadrado de lado a + b no solo contiene a² y b²: hacen falta dos rectángulos a·b."],
        doubts: [
          {
            id: "error-clasico",
            label: "¿Por qué (a + b)² no es a² + b²?",
            message: "Con números se ve enseguida: (5 + 3)² = 64, mientras que 5² + 3² = 34. Faltan 2 · 5 · 3 = 30.",
          },
        ],
      },
    },
    {
      title: "Cuadrado de una diferencia",
      beats: 3,
      tutor: {
        say: ["Al restar dos tiras a·b del cuadrado a², el rincón b² se quita dos veces y hay que sumarlo."],
        doubts: [
          {
            id: "ultimo-mas",
            label: "¿Por qué termina siempre en +b²?",
            message: "Algebraicamente porque (−b)² = +b², y geométricamente porque al quitar dos franjas de área ab se solapan en b².",
          },
        ],
      },
    },
    {
      title: "Suma por diferencia y factorización",
      beats: 3,
      tutor: {
        say: ["Al recortar b² de a², la franja sobrante se recoloca para formar un rectángulo de lados (a + b) y (a − b)."],
        doubts: [
          {
            id: "factorizar",
            label: "¿Cómo reconozco una diferencia de cuadrados?",
            message: "Busca una resta de dos cuadrados exactos: 4x² − 25 = (2x)² − 5² = (2x + 5)(2x − 5).",
          },
        ],
      },
    },
    {
      title: "Reto: disección de (a + b)²",
      done: solved,
      tutor: {
        say: ["Ajusta las longitudes a y b hasta lograr área total 64, doble producto 2ab = 24 y a > b."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Si (a + b)² = 64 entonces a + b = 8, y si 2ab = 24 entonces a · b = 12. Busca dos números con a > b.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-24"
      title="Identidades notables"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; las cuatro piezas del cuadrado">Cuadrado de una suma</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una <strong>identidad notable</strong> es una igualdad cierta para cualquier valor de las letras:
                  </p>
                  <Formula tex="(a + b)^2 = a^2 + 2ab + b^2" />
                  <Reveal at={1} beat={beat}>
                    <p>El cuadrado de lado a + b incluye los dos rectángulos cruzados a·b:</p>
                    <Formula tex="(3x + 1)^2 = 9x^2 + 6x + 1" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Error frecuente: (a + b)² ≠ a² + b². Por ejemplo, (5 + 3)² = 64, pero 5² + 3² = 34 (faltan 2·5·3 = 30).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Área del cuadrado de una suma (a + b)² = a² + 2ab + b²">
                    {/* Lado a = 132, b = 78 -> total 210 */}
                    <rect x={126} y={48} width={132} height={132} fill={`${C.curve}26`} stroke={C.curve} strokeWidth={2} />
                    <text x={192} y={120} textAnchor="middle" fontSize={22} fontWeight={700} fill={C.curve}>
                      {hsub(beat >= 2 ? "5² = 25" : "a²")}
                    </text>

                    <rect x={258} y={180} width={78} height={78} fill={`${C.point}28`} stroke={C.point} strokeWidth={2} />
                    <text x={297} y={225} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.point}>
                      {hsub(beat >= 2 ? "3² = 9" : "b²")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={258} y={48} width={78} height={132} fill={`${C.tangent}2a`} stroke={C.tangent} strokeWidth={2} />
                        <text x={297} y={120} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.tangent}>
                          {beat >= 2 ? "15" : "ab"}
                        </text>
                        <rect x={126} y={180} width={132} height={78} fill={`${C.tangent}2a`} stroke={C.tangent} strokeWidth={2} />
                        <text x={192} y={225} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.tangent}>
                          {beat >= 2 ? "15" : "ab"}
                        </text>
                      </g>
                    )}

                    <text x={192} y={36} textAnchor="middle" fontSize={16} fill={C.curve}>
                      {beat >= 2 ? "5" : "a"}
                    </text>
                    <text x={297} y={36} textAnchor="middle" fontSize={16} fill={C.point}>
                      {beat >= 2 ? "3" : "b"}
                    </text>
                    <text x={112} y={120} textAnchor="end" fontSize={16} fill={C.curve}>
                      {beat >= 2 ? "5" : "a"}
                    </text>
                    <text x={112} y={225} textAnchor="end" fontSize={16} fill={C.point}>
                      {beat >= 2 ? "3" : "b"}
                    </text>

                    <text x={231} y={292} textAnchor="middle" fontSize={16} fontWeight={700} fill={beat >= 1 ? C.tangent : INK.red}>
                      {hsub(beat >= 2 ? "25 + 15 + 15 + 9 = 64" : beat >= 1 ? "a² + 2ab + b²" : "Sin los rectángulos ab falta área")}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar; por qué suma b² al final">Cuadrado de una diferencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al elevar una resta al cuadrado, solo cambia el signo del doble producto:
                  </p>
                  <Formula tex="(a - b)^2 = a^2 - 2ab + b^2" />
                  <Reveal at={1} beat={beat}>
                    <p>Ejemplo con coeficientes:</p>
                    <Formula tex="(5x - 3)^2 = 25x^2 - 30x + 9" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      El último término es <strong>siempre positivo</strong>: en (x − 7)² = x² − 14x + 49, la esquina b² se restó dos veces y se devuelve sumando.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Área del cuadrado de una diferencia (a − b)² = a² − 2ab + b²">
                    {/* Cuadrado grande a = 200, esquina b = 66, interior a - b = 134 */}
                    <rect x={136} y={46} width={200} height={200} fill="none" stroke={C.ink} strokeWidth={1.8} />
                    <rect x={136} y={46} width={134} height={134} fill={`${C.curve}24`} stroke={C.curve} strokeWidth={2.2} />
                    <text x={203} y={118} textAnchor="middle" fontSize={19} fontWeight={700} fill={C.curve}>
                      {hsub("(a − b)²")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={270} y={46} width={66} height={134} fill={`${INK.red}1e`} stroke={INK.red} strokeDasharray="4 3" strokeWidth={1.6} />
                        <text x={303} y={118} textAnchor="middle" fontSize={14} fill={INK.red}>
                          −b(a−b)
                        </text>
                        <rect x={136} y={180} width={134} height={66} fill={`${INK.red}1e`} stroke={INK.red} strokeDasharray="4 3" strokeWidth={1.6} />
                        <text x={203} y={218} textAnchor="middle" fontSize={14} fill={INK.red}>
                          −b(a−b)
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={270} y={180} width={66} height={66} fill={`${C.tangent}30`} stroke={C.tangent} strokeWidth={2.2} />
                        <text x={303} y={218} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.tangent}>
                          {hsub("+b²")}
                        </text>
                      </g>
                    )}

                    <text x={203} y={34} textAnchor="middle" fontSize={15} fill={C.curve}>
                      a − b
                    </text>
                    <text x={303} y={34} textAnchor="middle" fontSize={15} fill={INK.red}>
                      b
                    </text>
                    <text x={122} y={148} textAnchor="end" fontSize={16} fill={C.ink}>
                      a
                    </text>

                    <text x={236} y={288} textAnchor="middle" fontSize={15} fontWeight={600} fill={beat >= 2 ? C.tangent : C.muted}>
                      {hsub(beat >= 2 ? "Al quitar dos franjas ab, el rincón b² se suma: −2ab + b²" : "Cuadrado total a² recortado por b en ambos lados")}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar; desarrollar y factorizar">Suma por diferencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al multiplicar la suma por la diferencia de dos términos, los productos cruzados se anulan:
                  </p>
                  <Formula tex="(a + b)(a - b) = a^2 - b^2" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="(4x - 3)(4x + 3) = 16x^2 - 9" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Leídas al revés, las identidades factorizan polinomios:</p>
                    <Formula tex="x^2 - 9 = (x + 3)(x - 3) \quad x^2 + 4x + 4 = (x + 2)^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Área de suma por diferencia: a² − b² recolocado en un rectángulo (a + b) por (a − b)">
                    {/* Rectángulo principal (a - b) x a */}
                    <rect x={84} y={62} width={150} height={106} fill={`${C.curve}24`} stroke={C.curve} strokeWidth={2} />
                    <text x={159} y={120} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.curve}>
                      a(a − b)
                    </text>
                    <text x={70} y={120} textAnchor="end" fontSize={15} fill={C.curve}>
                      a − b
                    </text>
                    <text x={159} y={50} textAnchor="middle" fontSize={15} fill={C.curve}>
                      a
                    </text>

                    {/* Tira derecha b(a - b) en su sitio inicial (beat 0) o recolocada (beat >= 1) */}
                    {beat === 0 ? (
                      <g>
                        <rect x={84} y={168} width={106} height={54} fill={`${C.point}28`} stroke={C.point} strokeWidth={2} />
                        <text x={137} y={200} textAnchor="middle" fontSize={15} fill={C.point}>
                          b(a − b)
                        </text>
                        <rect x={190} y={168} width={44} height={54} fill={`${INK.red}1a`} stroke={INK.red} strokeDasharray="4 3" strokeWidth={1.6} />
                        <text x={212} y={200} textAnchor="middle" fontSize={14} fill={INK.red}>
                          {hsub("−b²")}
                        </text>
                      </g>
                    ) : (
                      <g>
                        <rect x={234} y={62} width={106} height={106} fill={`${C.tangent}28`} stroke={C.tangent} strokeWidth={2} />
                        <text x={287} y={120} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.tangent}>
                          b(a − b)
                        </text>
                        <text x={287} y={50} textAnchor="middle" fontSize={15} fill={C.tangent}>
                          b
                        </text>
                        <path d="M84,182 V192 H340 V182" fill="none" stroke={C.tangent} strokeWidth={2} />
                        <text x={212} y={214} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.tangent}>
                          {hsub("(a + b)(a − b) = a² − b²")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={68} y={236} width={344} height={56} rx={9} fill={`${C.point}16`} stroke={C.point} strokeWidth={1.7} />
                        <text x={240} y={260} textAnchor="middle" fontSize={14} fill={C.point}>
                          Al revés (factorizar):
                        </text>
                        <text x={240} y={280} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                          {hsub("4x² − 25 = (2x + 5)(2x − 5) · 9x² − 6x + 1 = (3x − 1)²")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const unitPx = 15;
        const aPx = state.a * unitPx;
        const bPx = state.b * unitPx;
        const sqX = 135;
        const sqY = 22;
        const side = state.a + state.b;
        const totalArea = side * side;
        const a2 = state.a * state.a;
        const ab = state.a * state.b;
        const b2 = state.b * state.b;
        const col = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Disección de (a + b)²</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Ajusta las longitudes enteras <strong>a</strong> y <strong>b</strong> hasta formar un cuadrado de área total <strong>(a + b)² = 64</strong>, con <strong>a &gt; b</strong> y doble producto <strong>2ab = 24</strong>.
                </p>
                <Note tone="blue">
                  a = {es(state.a)}, b = {es(state.b)} → ({es(side)})² = {es(a2)} + {es(2 * ab)} + {es(b2)} = {es(totalArea)}
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: cuadrado (a + b)² dividido en a², 2ab y b²">
                  <g pointerEvents="none">
                    <rect x={sqX} y={sqY} width={aPx} height={aPx} fill={`${col}24`} stroke={col} strokeWidth={1.8} />
                    <rect x={sqX + aPx} y={sqY} width={bPx} height={aPx} fill={`${C.tangent}26`} stroke={C.tangent} strokeWidth={1.6} />
                    <rect x={sqX} y={sqY + aPx} width={aPx} height={bPx} fill={`${C.tangent}26`} stroke={C.tangent} strokeWidth={1.6} />
                    <rect x={sqX + aPx} y={sqY + aPx} width={bPx} height={bPx} fill={`${C.point}28`} stroke={C.point} strokeWidth={1.8} />

                    {aPx >= 28 && (
                      <text x={sqX + aPx / 2} y={sqY + aPx / 2 + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={col}>
                        {es(a2)}
                      </text>
                    )}
                    {bPx >= 22 && aPx >= 24 && (
                      <>
                        <text x={sqX + aPx + bPx / 2} y={sqY + aPx / 2 + 5} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.tangent}>
                          {es(ab)}
                        </text>
                        <text x={sqX + aPx / 2} y={sqY + aPx + bPx / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.tangent}>
                          {es(ab)}
                        </text>
                      </>
                    )}
                    {bPx >= 22 && (
                      <text x={sqX + aPx + bPx / 2} y={sqY + aPx + bPx / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.point}>
                        {es(b2)}
                      </text>
                    )}

                    <text x={sqX + (aPx + bPx) + 14} y={sqY + (aPx + bPx) / 2 + 5} fontSize={14} fontWeight={600} fill={C.ink}>
                      lado = {es(side)}
                    </text>

                    {/* Escalas fijas inferiores para a y b */}
                    <text x={96} y={258} textAnchor="end" fontSize={14} fontWeight={600} fill={C.curve}>
                      a = {es(state.a)}
                    </text>
                    <line x1={xTrack(MIN_AB)} y1={254} x2={xTrack(MAX_AB)} y2={254} stroke={C.ink} strokeOpacity={0.28} strokeWidth={2} />
                    <text x={96} y={294} textAnchor="end" fontSize={14} fontWeight={600} fill={C.point}>
                      b = {es(state.b)}
                    </text>
                    <line x1={xTrack(MIN_AB)} y1={290} x2={xTrack(MAX_AB)} y2={290} stroke={C.ink} strokeOpacity={0.28} strokeWidth={2} />
                    {[1, 2, 3, 4, 5, 6, 7].map((t) => (
                      <text key={t} x={xTrack(t)} y={314} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {t}
                      </text>
                    ))}
                  </g>

                  <DraggablePoint
                    x={xTrack(state.a)}
                    y={254}
                    label="Longitud a"
                    color={solved ? C.tangent : C.curve}
                    step={TRACK_STEP}
                    onMove={(mx) => {
                      const nextA = Math.max(MIN_AB, Math.min(MAX_AB, Math.round((mx - TRACK_X0) / TRACK_STEP)));
                      setState((s) => ({ ...s, a: nextA, checked: false }));
                    }}
                  />
                  <DraggablePoint
                    x={xTrack(state.b)}
                    y={290}
                    label="Longitud b"
                    color={solved ? C.tangent : C.point}
                    step={TRACK_STEP}
                    onMove={(mx) => {
                      const nextB = Math.max(MIN_AB, Math.min(MAX_AB, Math.round((mx - TRACK_X0) / TRACK_STEP)));
                      setState((s) => ({ ...s, b: nextB, checked: false }));
                    }}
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
