"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, PointOnCurve, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const BOLA_SRC = "/lesson/notebook/funciones-1-4esoa/bola-rampa.png";

function BolaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <path d={`M${x - 22},${y + 14} L${x + 22},${y + 14} L${x - 22},${y - 8} Z`} fill="#e2e8f0" stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round" />
      <circle cx={x - 6} cy={y - 6} r={7.5} fill={INK.amber} fillOpacity={0.8} stroke={C.ink} strokeWidth={1.6} />
    </g>
  );
}

const spaceFn = (t: number) => (t >= 0 && t <= 10 ? 0.1 * t * t : NaN);

// Cuota del impuesto en miles de euros según base liquidable x (en miles de euros).
function taxFn(k: number): number {
  if (k < 0) return NaN;
  if (k <= 4) return 0.15 * k;
  if (k <= 14) return 0.6 + 0.25 * (k - 4);
  if (k <= 26) return 3 + 0.28 * (k - 14);
  return 6.36 + 0.37 * (k - 26);
}

const Y_MIN = 0;
const Y_MAX = 10;

export type FormasState = {
  tBall: number;
  y0: number;
  y2: number;
  y6: number;
  y10: number;
  checked: boolean;
};

export const INITIAL_FORMAS_4ESO: FormasState = {
  tBall: 5,
  y0: 1,
  y2: 4,
  y6: 4,
  y10: 6,
  checked: false,
};

const validate = (raw: unknown): FormasState => {
  const s = (raw ?? {}) as Partial<FormasState>;
  return {
    tBall: Math.round(num(s.tBall, INITIAL_FORMAS_4ESO.tBall, 0, 10)),
    y0: Math.round(num(s.y0, INITIAL_FORMAS_4ESO.y0, Y_MIN, Y_MAX)),
    y2: Math.round(num(s.y2, INITIAL_FORMAS_4ESO.y2, Y_MIN, Y_MAX)),
    y6: Math.round(num(s.y6, INITIAL_FORMAS_4ESO.y6, Y_MIN, Y_MAX)),
    y10: Math.round(num(s.y10, INITIAL_FORMAS_4ESO.y10, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de enunciado a gráfica por tramos:
 * 2 € fijos hasta 2 km; de 2 a 6 km suma 1 €/km (llega a 6 €);
 * de 6 a 10 km suma 0,50 €/km (llega a 8 €).
 */
export function checkFormasFuncion4Eso(
  y0: number,
  y2: number,
  y6: number,
  y10: number,
) {
  if (y0 !== 2) {
    return {
      ok: false,
      message: `En x = 0 km marcas ${es(y0)} €, pero la tarifa fija inicial es de 2 €. Sitúa el punto de x = 0 en 2.`,
    };
  }
  if (y2 !== 2) {
    return {
      ok: false,
      message: `Hasta 2 km la tarifa se mantiene fija en 2 € (has puesto ${es(y2)} €). Lleva x = 2 a altura 2.`,
    };
  }
  if (y6 !== 6) {
    return {
      ok: false,
      message: `Entre 2 km y 6 km (4 km más) suma 1 €/km: 2 + 4 · 1 = 6 €, no ${es(y6)} €. Sitúa x = 6 en 6.`,
    };
  }
  if (y10 !== 8) {
    return {
      ok: false,
      message: `Entre 6 km y 10 km (4 km más) suma 0,50 €/km: 6 + 4 · 0,5 = 8 €, no ${es(y10)} €. Sitúa x = 10 en 8.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: has traducido el enunciado por tramos a la tabla y a la gráfica: (0, 2), (2, 2), (6, 6) y (10, 8).",
  };
}

export default function A58FuncionFormas() {
  const [state, setState] = useNotebookState("n4a-58", INITIAL_FORMAS_4ESO, validate);
  const result = state.checked
    ? checkFormasFuncion4Eso(state.y0, state.y2, state.y6, state.y10)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Cuatro formas de dar una función",
      beats: 3,
      tutor: {
        say: ["Una misma función puede presentarse como enunciado, tabla de valores, fórmula o gráfica."],
        doubts: [
          {
            id: "ventaja",
            label: "¿Cuál conviene usar?",
            message: "La fórmula es la más precisa para calcular; la gráfica permite ver el comportamiento global de un vistazo.",
          },
        ],
      },
    },
    {
      title: "Por una fórmula: bola en plano inclinado",
      beats: 3,
      tutor: {
        say: ["Con una fórmula, para hallar y en cualquier instante basta sustituir la variable independiente t."],
        doubts: [
          {
            id: "curva",
            label: "¿Por qué e = 0,1 t² es cada vez más empinada?",
            message: "Porque la velocidad v = 0,2 t crece con el tiempo: en cada segundo recorre más metros que en el anterior.",
          },
        ],
      },
    },
    {
      title: "Por una tabla por tramos: el impuesto",
      beats: 3,
      tutor: {
        say: ["Cuando los datos vienen en una tabla por tramos, toma la fila anterior y suma el tipo del tramo sobre lo que excede."],
        doubts: [
          {
            id: "base-25000",
            label: "¿Cuánto pagaría una base de 25 000 €?",
            message: "Usa la fila de 14 000 € (cuota 3 000 €): 3 000 + 0,28 · (25 000 − 14 000) = 6 080 €.",
          },
        ],
      },
    },
    {
      title: "Construye y comprueba: del enunciado a la gráfica",
      done: solved,
      tutor: {
        say: ["Calcula el precio en x = 0, 2, 6 y 10 km a partir del enunciado y sitúa los cuatro puntos en su altura."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Fijo hasta 2 km → (0, 2) y (2, 2); suma 4 · 1 = 4 € hasta 6 km → (6, 6); suma 4 · 0,5 = 2 € hasta 10 km → (10, 8).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-58"
      title="Cómo se nos presentan las funciones"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_FORMAS_4ESO)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · cuatro representaciones">Cuatro formas de dar una función</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una función puede describirse mediante un <strong>enunciado</strong>, una <strong>tabla</strong>, una{" "}
                    <strong>fórmula</strong> o una <strong>gráfica</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      La <strong>fórmula</strong> es la forma más precisa y operativa: para el sueldo,{" "}
                      <strong>S = (2 100 + 25x) · 0,85</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      La <strong>gráfica</strong> ofrece una visión global inmediata (si sube, baja, dónde está el máximo…).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro formas de expresar el sueldo según las horas extra">
                    <g pointerEvents="none">
                      {/* 1. Enunciado */}
                      <rect x={18} y={20} width={212} height={128} rx={10} fill="#ffffff" stroke={C.curve} strokeWidth={1.6} />
                      <text x={32} y={44} fontSize={13} fontWeight={700} fill={C.curve}>
                        1. Enunciado
                      </text>
                      <text x={32} y={70} fontSize={12} fill={C.ink}>
                        «2 100 € fijos más 25 € por
                      </text>
                      <text x={32} y={88} fontSize={12} fill={C.ink}>
                        cada hora extra, menos un
                      </text>
                      <text x={32} y={106} fontSize={12} fill={C.ink}>
                        15 % de impuestos.»
                      </text>

                      {/* 2. Tabla */}
                      <rect x={250} y={20} width={212} height={128} rx={10} fill="#ffffff" stroke={C.point} strokeWidth={1.6} />
                      <text x={264} y={44} fontSize={13} fontWeight={700} fill={C.point}>
                        2. Tabla de valores
                      </text>
                      <text x={274} y={70} fontSize={12} fontWeight={700} fill={C.muted}>
                        x (h)
                      </text>
                      <text x={356} y={70} fontSize={12} fontWeight={700} fill={C.muted}>
                        S (€)
                      </text>
                      <line x1={264} y1={76} x2={446} y2={76} stroke="#cbd5e1" />
                      {[
                        [0, "1 785,00"],
                        [10, "1 997,50"],
                        [15, "2 103,75"],
                      ].map(([hx, sy], i) => (
                        <g key={String(hx)}>
                          <text x={286} y={96 + i * 19} fontSize={12} fill={C.ink}>
                            {hx}
                          </text>
                          <text x={356} y={96 + i * 19} fontSize={12} fill={C.point} fontWeight={600}>
                            {sy}
                          </text>
                        </g>
                      ))}

                      {/* 3. Fórmula */}
                      {beat >= 1 && (
                        <>
                          <rect x={18} y={168} width={212} height={128} rx={10} fill="#ffffff" stroke={C.secant} strokeWidth={1.6} />
                          <text x={32} y={192} fontSize={13} fontWeight={700} fill={C.secant}>
                            3. Fórmula
                          </text>
                          <text x={124} y={232} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                            S = (2 100 + 25x) · 0,85
                          </text>
                          <text x={124} y={260} textAnchor="middle" fontSize={12} fill={C.muted}>
                            Para x = 15 → 2 103,75 €
                          </text>
                        </>
                      )}

                      {/* 4. Gráfica */}
                      {beat >= 2 && (
                        <>
                          <rect x={250} y={168} width={212} height={128} rx={10} fill="#ffffff" stroke={C.tangent} strokeWidth={1.6} />
                          <text x={264} y={192} fontSize={13} fontWeight={700} fill={C.tangent}>
                            4. Gráfica
                          </text>
                          <line x1={276} y1={272} x2={440} y2={272} stroke={C.ink} strokeWidth={1.3} />
                          <line x1={276} y1={272} x2={276} y2={204} stroke={C.ink} strokeWidth={1.3} />
                          <line x1={276} y1={258} x2={428} y2={210} stroke={C.tangent} strokeWidth={2.6} />
                          <circle cx={386} cy={223} r={4.5} fill={C.tangent} />
                          <text x={366} y={244} fontSize={11} fill={C.tangent}>
                            (15; 2 103,75)
                          </text>
                        </>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const eVal = spaceFn(state.tBall);
          const vVal = 0.2 * state.tBall;
          return (
            <>
              <PageHeading eyebrow="Explorar · calcular con fórmulas">Por una fórmula: bola en plano inclinado</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una bola baja con aceleración <strong>0,2 m/s²</strong>. Su espacio y velocidad siguen dos fórmulas:
                  </p>
                  <Formula tex="e = 0{,}1\,t^2 \;\text{(m)}, \qquad v = 0{,}2\,t \;\text{(m/s)}" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">
                      A los <strong>t = 5 s</strong>: ha recorrido <strong>e = 2,5 m</strong> y su velocidad es{" "}
                      <strong>v = 0,2 · 5 = 1 m/s</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      Arrastra el punto: en <strong>t = {es(state.tBall)} s</strong>, recorre{" "}
                      <strong>e = {es(eVal, 1)} m</strong> y va a <strong>v = {es(vVal, 1)} m/s</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Espacio recorrido por la bola: e = 0,1 t²" xMin={0} xMax={11} yMin={0} yMax={11} xLabel="t (s)" yLabel="e (m)">
                    {(plot) => (
                      <>
                        <g pointerEvents="none">
                          <Sketch
                            src={BOLA_SRC}
                            x={plot.left + 44}
                            y={plot.top + 32}
                            w={48}
                            h={36}
                            fallback={<BolaFallback x={plot.left + 44} y={plot.top + 32} />}
                          />
                          <Curve plot={plot} f={spaceFn} color={C.curve} />
                          {beat >= 1 && (
                            <>
                              <circle cx={plot.x(5)} cy={plot.y(2.5)} r={4.5} fill={C.tangent} />
                              <Tag plot={plot} x={5} y={2.5} text="(5; 2,5)" color={C.tangent} side={1} dy={14} />
                            </>
                          )}
                          <line x1={plot.x(state.tBall)} y1={plot.y(0)} x2={plot.x(state.tBall)} y2={plot.y(eVal)} stroke={C.point} strokeDasharray="4 4" />
                          <line x1={plot.x(0)} y1={plot.y(eVal)} x2={plot.x(state.tBall)} y2={plot.y(eVal)} stroke={C.point} strokeDasharray="4 4" />
                        </g>
                        <PointOnCurve
                          plot={plot}
                          f={spaceFn}
                          x={state.tBall}
                          name={`(${es(state.tBall)}; ${es(eVal, 1)})`}
                          color={C.point}
                          side={state.tBall > 7 ? -1 : 1}
                          min={0}
                          max={10}
                          step={1}
                          onMove={(x) => setState((s) => ({ ...s, tBall: Math.round(x) }))}
                        />
                      </>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explorar · leer e interpolar una tabla">Por una tabla por tramos: el impuesto</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La tabla fija la <strong>cuota</strong> según la base liquidable: hasta 4 000 € al 15 %; hasta 14 000 € al 25 % (cuota 600 € en 4 000); hasta 26 000 € al 28 % (cuota 3 000 € en 14 000); después al 37 %.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      <strong>Regla:</strong> cuota = cuota de la fila + tipo · (base − base de la fila).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="600 + 0{,}25 \cdot (12\,640 - 4\,000) = 600 + 2\,160 = 2\,760" />
                    <Note tone="green">
                      Para una base de 12 640 €, la cuota total es <strong>2 760 €</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Cuota del impuesto según base liquidable (en miles de euros)" xMin={0} xMax={32} yMin={0} yMax={9} xLabel="miles €" yLabel="cuota (miles €)">
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={taxFn} color={C.curve} />
                        {[
                          { x: 4, y: 0.6, label: "(4; 0,6)" },
                          { x: 14, y: 3, label: "(14; 3)" },
                          { x: 26, y: 6.36, label: "(26; 6,36)" },
                        ].map((p) => (
                          <g key={p.x}>
                            <circle cx={plot.x(p.x)} cy={plot.y(p.y)} r={4.5} fill={C.curve} />
                            <Tag plot={plot} x={p.x} y={p.y} text={p.label} color={C.curve} side={-1} dy={-8} />
                          </g>
                        ))}
                        {beat >= 1 && (
                          <>
                            <line x1={plot.x(4)} y1={plot.y(0.6)} x2={plot.x(12.64)} y2={plot.y(0.6)} stroke={C.point} strokeDasharray="4 3" strokeWidth={1.8} />
                            <line x1={plot.x(12.64)} y1={plot.y(0.6)} x2={plot.x(12.64)} y2={plot.y(2.76)} stroke={C.point} strokeDasharray="4 3" strokeWidth={1.8} />
                            <Tag plot={plot} x={8.3} y={0.6} text="+8 640" color={C.point} side={1} dy={16} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(12.64)} cy={plot.y(2.76)} r={5.5} fill={C.tangent} />
                            <Tag plot={plot} x={12.64} y={2.76} text="2 760 €" color={C.tangent} side={-1} dy={-10} />
                          </>
                        )}
                      </g>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        const handles: { x: number; y: number; key: "y0" | "y2" | "y6" | "y10"; label: string }[] = [
          { x: 0, y: state.y0, key: "y0", label: "Precio para 0 km" },
          { x: 2, y: state.y2, key: "y2", label: "Precio para 2 km" },
          { x: 6, y: state.y6, key: "y6", label: "Precio para 6 km" },
          { x: 10, y: state.y10, key: "y10", label: "Precio para 10 km" },
        ];

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Del enunciado a la gráfica</PageHeading>
            <div className="nb-columns">
              <div>
                <p>Traduce este enunciado por tramos arrastrando los cuatro puntos hasta su altura:</p>
                <Note tone="blue">
                  • De 0 a 2 km: tarifa fija de <strong>2 €</strong>.
                  <br />• De 2 a 6 km: suma <strong>1 €</strong> por cada km extra.
                  <br />• De 6 a 10 km: suma <strong>0,50 €</strong> por cada km extra.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: representa la tarifa por tramos en el plano" xMin={0} xMax={11} yMin={Y_MIN} yMax={Y_MAX} xLabel="km" yLabel="€">
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <polyline
                          points={handles.map((h) => `${plot.x(h.x)},${plot.y(h.y)}`).join(" ")}
                          fill="none"
                          stroke={solved ? C.tangent : C.curve}
                          strokeWidth={2.8}
                          strokeDasharray={solved ? undefined : "6 4"}
                        />
                        {handles.map((h) => (
                          <g key={h.key}>
                            <line x1={plot.x(h.x)} y1={plot.top} x2={plot.x(h.x)} y2={plot.bottom} stroke="#5856d61f" />
                            <Tag
                              plot={plot}
                              x={h.x}
                              y={h.y}
                              text={`(${es(h.x)}, ${es(h.y)})`}
                              color={solved ? C.tangent : C.point}
                              side={h.x === 10 ? -1 : 1}
                              dy={-10}
                            />
                          </g>
                        ))}
                      </g>
                      {handles.map((h) => (
                        <DraggablePoint
                          key={h.key}
                          x={plot.x(h.x)}
                          y={plot.y(h.y)}
                          label={h.label}
                          color={solved ? C.tangent : C.point}
                          step={Math.abs(plot.y(0) - plot.y(1))}
                          onMove={(_, py) =>
                            setState((s) => ({
                              ...s,
                              [h.key]: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(py)))),
                              checked: false,
                            }))
                          }
                        />
                      ))}
                    </>
                  )}
                </CartesianPlane>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
