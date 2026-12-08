"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const MONEDAS_SRC = "/lesson/notebook/ecuaciones-3eso/monedas.png";

function MonedasFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x - 6} cy={y + 6} rx={12} ry={5} fill="#fde68a" stroke={C.ink} strokeWidth={1.4} />
      <ellipse cx={x - 6} cy={y + 1} rx={12} ry={5} fill="#fcd34d" stroke={C.ink} strokeWidth={1.4} />
      <ellipse cx={x + 8} cy={y + 3} rx={12} ry={5} fill="#fde68a" stroke={C.ink} strokeWidth={1.4} />
      <ellipse cx={x + 8} cy={y - 2} rx={12} ry={5} fill="#fcd34d" stroke={C.ink} strokeWidth={1.4} />
    </g>
  );
}

type State = { h: number; b: number; checked: boolean };
const INITIAL: State = { h: 4, b: 6, checked: false };

const MIN_H = 1;
const MAX_H = 9;
const MIN_B = 1;
const MAX_B = 14;

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    h: Math.round(num(s.h, INITIAL.h, MIN_H, MAX_H)),
    b: Math.round(num(s.b, INITIAL.b, MIN_B, MAX_B)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto geométrico de 2.º grado:
 * La base mide 3 cm más que la altura (b = h + 3) y el área es 40 cm² (b · h = 40)
 * ⇒ h = 5 cm, b = 8 cm (descartando h = −8).
 */
export function checkRectAreaProblem(h: number, b: number) {
  const area = h * b;
  if (b !== h + 3) {
    return {
      ok: false,
      message: `Tu rectángulo mide ${es(h)} cm de altura y ${es(b)} cm de base: la base debe medir 3 cm más que la altura (${es(h + 3)} cm, no ${es(b)} cm).`,
    };
  }
  if (area !== 40) {
    return {
      ok: false,
      message: `La base mide 3 cm más que la altura (${es(b)} = ${es(h)} + 3), pero el área es ${es(area)} cm² en lugar de 40 cm².`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: altura 5 cm y base 8 cm (8 = 5 + 3 y 5 · 8 = 40 cm², descartando la solución negativa x = −8).",
  };
}

const ORIGIN_X = 68;
const ORIGIN_Y = 64;
const SCALE = 24;

export default function T30ProblemasEcuaciones() {
  const [state, setState] = useNotebookState("n3e-30", INITIAL, validate);
  const result = state.checked ? checkRectAreaProblem(state.h, state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Cuatro pasos y edades",
      beats: 3,
      tutor: {
        say: ["Nombra la incógnita, relaciona los datos en una ecuación, resuelve e interpreta la solución."],
        doubts: [
          {
            id: "edades",
            label: "¿Por qué sumamos x a los tres?",
            message: "Porque pasan los mismos x años para el padre (37 + x) y para cada hijo (8 + x y 5 + x).",
          },
        ],
      },
    },
    {
      title: "Repartos con ecuaciones",
      beats: 3,
      tutor: {
        say: ["Expresa todas las partes a partir de la primera para quedarte con una sola incógnita."],
        doubts: [
          {
            id: "tercera",
            label: "¿Por qué la tercera parte es x + 200?",
            message: "Porque supera en 100 € a la segunda, que ya era x + 100: (x + 100) + 100 = x + 200.",
          },
        ],
      },
    },
    {
      title: "Problemas geométricos de 2.º grado",
      beats: 3,
      tutor: {
        say: ["Al multiplicar dimensiones aparece una ecuación de 2.º grado; descarta soluciones negativas sin sentido físico."],
        doubts: [
          {
            id: "negativa",
            label: "¿Por qué se descarta x = −12?",
            message: "Porque x representa la altura de un rectángulo en metros y una longitud nunca puede ser negativa.",
          },
        ],
      },
    },
    {
      title: "Reto: el rectángulo de 40 cm²",
      done: solved,
      tutor: {
        say: ["Arrastra el vértice morado hasta que la base supere en 3 cm a la altura y el área sea 40 cm²."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Si altura = x y base = x + 3, x(x + 3) = 40 ⇒ x² + 3x − 40 = 0, cuya raíz positiva es x = 5.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-30"
      title="Problemas con ecuaciones"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · método de resolución">Cuatro pasos y edades</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un padre de <strong>37 años</strong> tiene dos hijos de <strong>8</strong> y <strong>5</strong>. ¿Dentro de cuántos años tendrá el padre la suma de sus edades?
                  </p>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>1. Nombrar y 2. Relacionar:</strong> dentro de x años:
                    </p>
                    <Formula tex="37 + x = (8 + x) + (5 + x)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>3. Resolver:</strong>
                    </p>
                    <Formula tex="37 + x = 13 + 2x \;\Rightarrow\; x = 24\text{ años}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">4. Comprobar: padre 37 + 24 = 61; hijos 32 + 29 = 61 años.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Evolución de las edades del padre y los dos hijos">
                    {["1. Nombrar", "2. Relacionar", "3. Resolver", "4. Comprobar"].map((step, i) => (
                      <g key={step} opacity={i === 0 || beat >= i - 1 ? 1 : 0.25}>
                        <rect x={22 + i * 112} y={32} width={102} height={36} rx={7} fill="#71508c16" stroke={C.point} strokeWidth={1.4} />
                        <text x={73 + i * 112} y={55} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.point}>
                          {step}
                        </text>
                      </g>
                    ))}

                    <text x={36} y={132} fontSize={14} fontWeight={600} fill={C.curve}>
                      Padre
                    </text>
                    <rect x={118} y={110} width={185} height={32} rx={5} fill={`${C.curve}26`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={210} y={131} textAnchor="middle" fontSize={14} fill={C.curve}>
                      37
                    </text>
                    <rect x={303} y={110} width={120} height={32} rx={5} fill={`${C.tangent}26`} stroke={C.tangent} strokeWidth={1.6} />
                    <text x={363} y={131} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                      {beat >= 1 ? "+ 24" : "+ x"}
                    </text>

                    <text x={36} y={196} fontSize={14} fontWeight={600} fill={C.point}>
                      Hijos
                    </text>
                    <rect x={118} y={174} width={65} height={32} rx={5} fill={`${C.point}26`} stroke={C.point} strokeWidth={1.6} />
                    <text x={150} y={195} textAnchor="middle" fontSize={13} fill={C.point}>
                      8 + 5
                    </text>
                    <rect x={183} y={174} width={240} height={32} rx={5} fill={`${C.tangent}26`} stroke={C.tangent} strokeWidth={1.6} />
                    <text x={303} y={195} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                      {beat >= 1 ? "+ 24 + 24" : "+ x + x"}
                    </text>

                    <text x={240} y={266} textAnchor="middle" fontSize={16} fontWeight={700} fill={beat >= 2 ? C.tangent : C.ink}>
                      {beat >= 2 ? "Dentro de 24 años: 61 = 32 + 29" : "Igualamos ambas barras: 37 + x = 13 + 2x"}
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
              <PageHeading eyebrow="Explicar · partes ligadas">Repartos con ecuaciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Se reparten <strong>1 500 €</strong> en tres partes: la segunda supera a la primera en <strong>100 €</strong> y la tercera supera a la segunda en otros <strong>100 €</strong>.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="x + (x + 100) + (x + 200) = 1\,500" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="3x + 300 = 1\,500 \;\Rightarrow\; 3x = 1\,200 \;\Rightarrow\; x = 400\text{ €}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Las tres partes son 400 €, 500 € y 600 € (400 + 500 + 600 = 1 500 €).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reparto de 1500 euros en tres partes">
                    <Sketch src={MONEDAS_SRC} x={418} y={54} w={48} h={42} fallback={<MonedasFallback x={418} y={54} />} />

                    {[
                      { label: "1.ª", extra: 0, val: "400 €", col: C.curve, y: 76 },
                      { label: "2.ª", extra: 100, val: "500 €", col: C.point, y: 136 },
                      { label: "3.ª", extra: 200, val: "600 €", col: C.secant, y: 196 },
                    ].map((row) => (
                      <g key={row.label}>
                        <text x={44} y={row.y + 22} fontSize={14} fontWeight={600} fill={row.col}>
                          {row.label}
                        </text>
                        <rect x={92} y={row.y} width={160} height={34} rx={5} fill={`${row.col}26`} stroke={row.col} strokeWidth={1.6} />
                        <text x={172} y={row.y + 22} textAnchor="middle" fontSize={14} fontWeight={600} fill={row.col}>
                          {beat >= 1 ? "400 €" : "x"}
                        </text>
                        {row.extra > 0 && (
                          <>
                            <rect
                              x={252}
                              y={row.y}
                              width={row.extra * 0.65}
                              height={34}
                              rx={5}
                              fill={`${INK.amber}26`}
                              stroke={INK.amber}
                              strokeWidth={1.5}
                            />
                            <text x={252 + row.extra * 0.325} y={row.y + 22} textAnchor="middle" fontSize={13} fill={INK.amber}>
                              +{row.extra}
                            </text>
                          </>
                        )}
                        {beat >= 2 && (
                          <text x={398} y={row.y + 22} fontSize={14} fontWeight={700} fill={C.tangent}>
                            = {row.val}
                          </text>
                        )}
                      </g>
                    ))}

                    <text x={240} y={276} textAnchor="middle" fontSize={15} fontWeight={700} fill={beat >= 2 ? C.tangent : C.ink}>
                      {beat >= 2 ? "400 + 500 + 600 = 1 500 €" : "3x + 300 = 1 500 €"}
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
              <PageHeading eyebrow="Explicar · interpretar las raíces">Problemas geométricos de 2.º grado</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La base de un rectángulo mide <strong>5 m más</strong> que su altura y su área es <strong>84 m²</strong>.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="x(x + 5) = 84 \;\Rightarrow\; x^2 + 5x - 84 = 0" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="x = \dfrac{-5 \pm \sqrt{25 + 336}}{2} = \dfrac{-5 \pm 19}{2} \;\Rightarrow\; x = 7 \text{ o } x = -12" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">Se descarta x = −12: una longitud no es negativa. Altura 7 m y base 12 m.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectángulo de altura x, base x + 5 y área 84 m²">
                    <rect x={100} y={76} width={154} height={154} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2} />
                    <rect x={254} y={76} width={110} height={154} fill={`${C.point}22`} stroke={C.point} strokeWidth={2} />

                    <text x={177} y={158} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.curve}>
                      {beat >= 2 ? "49 m²" : "x²"}
                    </text>
                    <text x={309} y={158} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.point}>
                      {beat >= 2 ? "35 m²" : "5x"}
                    </text>

                    <text x={177} y={62} textAnchor="middle" fontSize={15} fill={C.curve}>
                      {beat >= 2 ? "7 m" : "x"}
                    </text>
                    <text x={309} y={62} textAnchor="middle" fontSize={15} fill={C.point}>
                      5 m
                    </text>
                    <text x={86} y={158} textAnchor="end" fontSize={15} fill={C.curve}>
                      {beat >= 2 ? "7 m" : "x"}
                    </text>

                    <text x={240} y={272} textAnchor="middle" fontSize={15} fontWeight={600} fill={beat >= 2 ? C.tangent : INK.red}>
                      {beat === 0
                        ? "Área total = x² + 5x = 84 m²"
                        : beat === 1
                          ? "x = 7 vale · x = −12 se descarta"
                          : "Solución válida: 7 m × 12 m = 84 m²"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const rectW = state.b * SCALE;
        const rectH = state.h * SCALE;
        const area = state.h * state.b;
        const col = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">El rectángulo de 40 cm²</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  La base de un rectángulo mide <strong>3 cm más</strong> que su altura y su área es <strong>40 cm²</strong>. Arrastra el vértice inferior derecho hasta construirlo.
                </p>
                <Note tone="blue">
                  Actual: altura = {es(state.h)} cm, base = {es(state.b)} cm, área = {es(area)} cm².
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: rectángulo de área 40 cm² con base 3 cm mayor que la altura">
                  {/* Rejilla fija de 1 cm */}
                  {Array.from({ length: MAX_B + 1 }, (_, cm) => (
                    <line
                      key={`gx-${cm}`}
                      x1={ORIGIN_X + cm * SCALE}
                      y1={ORIGIN_Y}
                      x2={ORIGIN_X + cm * SCALE}
                      y2={ORIGIN_Y + MAX_H * SCALE}
                      stroke="#e3e5f3"
                      strokeWidth={cm % 2 === 0 ? 1.2 : 0.7}
                      pointerEvents="none"
                    />
                  ))}
                  {Array.from({ length: MAX_H + 1 }, (_, cm) => (
                    <line
                      key={`gy-${cm}`}
                      x1={ORIGIN_X}
                      y1={ORIGIN_Y + cm * SCALE}
                      x2={ORIGIN_X + MAX_B * SCALE}
                      y2={ORIGIN_Y + cm * SCALE}
                      stroke="#e3e5f3"
                      strokeWidth={cm % 2 === 0 ? 1.2 : 0.7}
                      pointerEvents="none"
                    />
                  ))}

                  <rect
                    x={ORIGIN_X}
                    y={ORIGIN_Y}
                    width={rectW}
                    height={rectH}
                    rx={2}
                    fill={`${col}24`}
                    stroke={col}
                    strokeWidth={2.2}
                    pointerEvents="none"
                  />

                  <text x={ORIGIN_X + rectW / 2} y={ORIGIN_Y - 12} textAnchor="middle" fontSize={14} fontWeight={600} fill={col} pointerEvents="none">
                    base = {es(state.b)} cm
                  </text>
                  <text x={ORIGIN_X - 10} y={ORIGIN_Y + rectH / 2 + 5} textAnchor="end" fontSize={14} fontWeight={600} fill={col} pointerEvents="none">
                    {es(state.h)} cm
                  </text>
                  <text x={ORIGIN_X + rectW / 2} y={ORIGIN_Y + rectH + 24} textAnchor="middle" fontSize={13} fill={C.muted} pointerEvents="none">
                    Área = {es(area)} cm²
                  </text>

                  <DraggablePoint
                    x={ORIGIN_X + rectW}
                    y={ORIGIN_Y + rectH}
                    label="Vértice del rectángulo"
                    color={col}
                    step={SCALE}
                    onMove={(mx, my) =>
                      setState({
                        b: Math.max(MIN_B, Math.min(MAX_B, Math.round((mx - ORIGIN_X) / SCALE))),
                        h: Math.max(MIN_H, Math.min(MAX_H, Math.round((my - ORIGIN_Y) / SCALE))),
                        checked: false,
                      })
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
