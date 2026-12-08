"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const MOVIL_SRC = "/lesson/notebook/lineales-3eso/movil-tarifa.png";
const DEPOSITO_SRC = "/lesson/notebook/lineales-3eso/deposito-agua.png";

function MovilFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 13} y={y - 21} width={26} height={42} rx={5} fill="#eef2ff" stroke={C.ink} strokeWidth={1.7} />
      <rect x={x - 9} y={y - 15} width={18} height={26} rx={2} fill="#ffffff" stroke={C.curve} strokeWidth={1.2} />
      <circle cx={x} cy={y + 16} r={2} fill={C.ink} />
    </g>
  );
}

function DepositoFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 17} y={y - 19} width={34} height={38} rx={4} fill="#ffffff" stroke={C.ink} strokeWidth={1.7} />
      <rect x={x - 15} y={y} width={30} height={17} rx={2} fill="#60a5fa" fillOpacity={0.35} />
      <line x1={x - 15} y1={y} x2={x + 15} y2={y} stroke={C.curve} strokeWidth={1.6} />
      <path d={`M${x + 17},${y + 9} H${x + 24} V${y + 13}`} fill="none" stroke={C.ink} strokeWidth={1.7} />
    </g>
  );
}

const X_MIN = 0;
const X_MAX = 10;
const Y_MIN = 0;
const Y_MAX = 120;

const snapTen = (v: number) => Math.max(Y_MIN, Math.min(Y_MAX, Math.round(v / 10) * 10));

type State = { yA2: number; yB6: number; px: number; py: number; checked: boolean };
const INITIAL: State = { yA2: 70, yB6: 110, px: 4, py: 60, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    yA2: snapTen(num(s.yA2, INITIAL.yA2, Y_MIN, Y_MAX)),
    yB6: snapTen(num(s.yB6, INITIAL.yB6, Y_MIN, Y_MAX)),
    px: Math.round(num(s.px, INITIAL.px, X_MIN, X_MAX)),
    py: snapTen(num(s.py, INITIAL.py, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/** Validador puro del estudio conjunto de y = 10x + 20 e y = 5x + 60. */
export function checkEstudioConjunto3Eso(
  yA2: number,
  yB6: number,
  px: number,
  py: number,
) {
  if (yA2 !== 40) {
    return {
      ok: false,
      message: `En el depósito A (y = 10x + 20), para x = 2 min debe haber 10 · 2 + 20 = 40 L, pero has puesto A en ${es(yA2)} L.`,
    };
  }
  if (yB6 !== 90) {
    return {
      ok: false,
      message: `En el depósito B (y = 5x + 60), para x = 6 min debe haber 5 · 6 + 60 = 90 L, pero has puesto B en ${es(yB6)} L.`,
    };
  }
  if (px !== 8 || py !== 100) {
    return {
      ok: false,
      message: `Las dos rectas están bien trazadas, pero su punto de corte es (8, 100) (10 · 8 + 20 = 5 · 8 + 60 = 100), no (${es(px)}, ${es(py)}).`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: y = 10x + 20 e y = 5x + 60 se cortan en P(8, 100); a los 8 min ambos depósitos tienen 100 L.",
  };
}

export default function T47AplicacionesLineal() {
  const [state, setState] = useNotebookState("n3e-47", INITIAL, validate);
  const result = state.checked
    ? checkEstudioConjunto3Eso(state.yA2, state.yB6, state.px, state.py)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Modelar con funciones lineales",
      beats: 3,
      tutor: {
        say: ["La cantidad inicial o fija es n; lo que aumenta o disminuye por cada unidad de x es m."],
        doubts: [
          {
            id: "signo-m",
            label: "¿Cuándo es negativa la pendiente en un problema?",
            message: "Cuando la magnitud disminuye al avanzar el tiempo: por ejemplo, la distancia que falta o el agua que se vacía.",
          },
        ],
      },
    },
    {
      title: "Estudio conjunto: el punto de corte",
      beats: 3,
      tutor: {
        say: ["Al dibujar dos funciones en los mismos ejes, el punto donde se cortan resuelve el sistema de sus ecuaciones."],
        doubts: [
          {
            id: "igualacion",
            label: "¿Qué significa igualar las dos expresiones?",
            message: "Buscas el instante x en el que ambas funciones valen exactamente lo mismo (misma y).",
          },
        ],
      },
    },
    {
      title: "Dos depósitos en el tiempo",
      beats: 3,
      tutor: {
        say: ["Compara las ordenadas iniciales y las velocidades (pendientes) para saber cuándo se alcanzan."],
        doubts: [
          {
            id: "vaciado",
            label: "¿Cómo se plantea si entra y sale agua a la vez?",
            message: "La pendiente neta es la diferencia: si entran 30 l/min y salen 80 l/min, cambia a −50 l/min.",
          },
        ],
      },
    },
    {
      title: "Reto: encuentro de dos depósitos",
      done: solved,
      tutor: {
        say: ["Ajusta las rectas de A (en x = 2) y B (en x = 6) y sitúa P en su punto de corte."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "A(2, 40), B(6, 90). Igualando 10x + 20 = 5x + 60 resulta 5x = 40 → x = 8 min, y = 100 L.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-47"
      title="Aplicaciones y estudio conjunto de dos funciones"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · de la situación a y = mx + n">Modelar con funciones lineales</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si una magnitud parte de un valor fijo <strong>n</strong> y cambia de forma uniforme a razón de{" "}
                    <strong>m</strong> por unidad, el modelo es <strong>y = mx + n</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      Llamada móvil: <strong>0,80 €</strong> de establecimiento más <strong>0,50 €/min</strong> →{" "}
                      <strong>y = 0,5x + 0,8</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Si la magnitud disminuye (un tren a 750 km acercándose a 200 km/h), la pendiente es negativa:{" "}
                      <strong>d = 750 − 200t</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Tarifa móvil y = 0,5x + 0,8" xMin={0} xMax={6} yMin={0} yMax={4} xLabel="min" yLabel="€">
                    {(plot) => (
                      <g pointerEvents="none">
                        <Sketch
                          src={MOVIL_SRC}
                          x={plot.right - 34}
                          y={plot.bottom - 34}
                          w={40}
                          h={52}
                          fallback={<MovilFallback x={plot.right - 34} y={plot.bottom - 34} />}
                        />
                        <circle cx={plot.x(0)} cy={plot.y(0.8)} r={5.5} fill={C.point} />
                        <Tag plot={plot} x={0} y={0.8} text="(0; 0,8)" color={C.point} side={1} dy={16} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0, 0.8]} slope={0.5} color={C.curve} />
                            <circle cx={plot.x(4)} cy={plot.y(2.8)} r={5} fill={C.curve} />
                            <Tag plot={plot} x={4} y={2.8} text="y = 0,5x + 0,8" color={C.curve} side={-1} dy={-12} />
                          </>
                        )}
                        {beat >= 2 && (
                          <text x={plot.left + 12} y={plot.top + 16} fontSize={13} fill={INK.red}>
                            Si disminuye: m &lt; 0 (ej. d = 750 − 200t)
                          </text>
                        )}
                      </g>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · resolver sistemas gráficamente">Estudio conjunto: el punto de corte</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para comparar dos procesos lineales a la vez, se dibujan sus rectas en los{" "}
                    <strong>mismos ejes</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Un peatón sale a <strong>4 km/h</strong> (<em>y = 4x</em>). Media hora después sale un ciclista a{" "}
                      <strong>10 km/h</strong> (<em>y = 10(x − 0,5) = 10x − 5</em>).
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="4x = 10x - 5 \;\Rightarrow\; x = \dfrac{5}{6}\text{ h} = 50\text{ min}" />
                    <Note tone="green">
                      El <strong>punto de corte</strong> da el instante y el lugar en que se encuentran: es la solución
                      del sistema.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Encuentro entre peatón (y = 4x) y ciclista (y = 10x − 5)" xMin={0} xMax={1.5} yMin={0} yMax={6} xLabel="h" yLabel="km">
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 0]} slope={4} color={C.curve} />
                        <Tag plot={plot} x={1.25} y={5} text="peatón: 4x" color={C.curve} side={-1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0.5, 0]} slope={10} color={C.point} />
                            <Tag plot={plot} x={0.6} y={1} text="ciclista: 10x − 5" color={C.point} side={1} dy={14} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(5 / 6)} cy={plot.y(10 / 3)} r={6} fill={C.tangent} />
                            <Tag plot={plot} x={5 / 6} y={10 / 3} text="Corte (5/6; 10/3)" color={C.tangent} side={-1} dy={-12} />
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

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar · caudales y vaciado">Dos depósitos en el tiempo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un depósito tiene <strong>240 L</strong> y recibe <strong>9 L/min</strong> (<em>240 + 9t</em>). Otro
                    tiene <strong>300 L</strong> y recibe <strong>4 L/min</strong> (<em>300 + 4t</em>).
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="240 + 9t = 300 + 4t \;\Rightarrow\; 5t = 60 \;\Rightarrow\; t = 12\text{ min}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      Si un depósito de 350 L recibe 30 L/min y vacía 80 L/min, pierde 50 L/min:{" "}
                      <strong>350 − 50t = 0 → 7 min</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Dos depósitos que se igualan a los 12 minutos" xMin={0} xMax={16} yMin={0} yMax={420} xLabel="min" yLabel="L">
                    {(plot) => (
                      <g pointerEvents="none">
                        <Sketch
                          src={DEPOSITO_SRC}
                          x={plot.right - 34}
                          y={plot.bottom - 34}
                          w={48}
                          h={48}
                          fallback={<DepositoFallback x={plot.right - 34} y={plot.bottom - 34} />}
                        />
                        <Line plot={plot} through={[0, 240]} slope={9} color={C.curve} />
                        <Tag plot={plot} x={3} y={267} text="240 + 9t" color={C.curve} side={1} dy={16} />
                        <Line plot={plot} through={[0, 300]} slope={4} color={C.point} />
                        <Tag plot={plot} x={3} y={312} text="300 + 4t" color={C.point} side={-1} dy={-12} />
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(12)} cy={plot.y(348)} r={6} fill={C.tangent} />
                            <Tag plot={plot} x={12} y={348} text="(12, 348)" color={C.tangent} side={-1} dy={-12} />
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

        const slopeA = (state.yA2 - 20) / 2;
        const slopeB = (state.yB6 - 60) / 6;
        const colA = solved ? C.tangent : C.curve;
        const colB = solved ? C.tangent : C.point;
        const colP = solved ? C.tangent : C.secant;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Encuentro de dos depósitos
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Depósito <strong>A</strong>: <strong>20 L</strong> iniciales y <strong>+10 L/min</strong> (
                  <em>y = 10x + 20</em>).
                  <br />
                  Depósito <strong>B</strong>: <strong>60 L</strong> iniciales y <strong>+5 L/min</strong> (
                  <em>y = 5x + 60</em>).
                </p>
                <Note tone="blue">
                  1. Arrastra <strong>A</strong> (en x = 2) y <strong>B</strong> (en x = 6) para trazar ambas rectas.
                  <br />
                  2. Sitúa <strong>P</strong> en el punto donde tienen los mismos litros.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane
                  label="Reto: traza y = 10x + 20 e y = 5x + 60 y marca su punto de corte"
                  xMin={X_MIN}
                  xMax={X_MAX}
                  yMin={Y_MIN}
                  yMax={Y_MAX}
                  xLabel="min"
                  yLabel="L"
                >
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Sketch
                          src={DEPOSITO_SRC}
                          x={plot.right - 34}
                          y={plot.bottom - 34}
                          w={46}
                          h={46}
                          fallback={<DepositoFallback x={plot.right - 34} y={plot.bottom - 34} />}
                        />
                        <line x1={plot.x(2)} y1={plot.top} x2={plot.x(2)} y2={plot.bottom} stroke="#5856d61f" />
                        <line x1={plot.x(6)} y1={plot.top} x2={plot.x(6)} y2={plot.bottom} stroke="#5856d61f" />
                        <Line plot={plot} through={[0, 20]} slope={slopeA} color={colA} dashed={!solved} />
                        <Line plot={plot} through={[0, 60]} slope={slopeB} color={colB} dashed={!solved} />
                        <circle cx={plot.x(0)} cy={plot.y(20)} r={5} fill={colA} />
                        <circle cx={plot.x(0)} cy={plot.y(60)} r={5} fill={colB} />
                        <Tag plot={plot} x={0} y={20} text="(0, 20)" color={colA} side={1} dy={14} />
                        <Tag plot={plot} x={0} y={60} text="(0, 60)" color={colB} side={1} dy={-10} />
                        <Tag
                          plot={plot}
                          x={2}
                          y={state.yA2}
                          text={`A(2, ${es(state.yA2)})`}
                          color={colA}
                          side={1}
                          dy={state.yA2 >= 110 ? 18 : -10}
                        />
                        <Tag
                          plot={plot}
                          x={6}
                          y={state.yB6}
                          text={`B(6, ${es(state.yB6)})`}
                          color={colB}
                          side={-1}
                          dy={state.yB6 >= 110 ? 18 : -10}
                        />
                        <Tag
                          plot={plot}
                          x={state.px}
                          y={state.py}
                          text={`P(${es(state.px)}, ${es(state.py)})`}
                          color={colP}
                          side={state.px >= 8 ? -1 : 1}
                          dy={state.py >= 110 ? 18 : -10}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(2)}
                        y={plot.y(state.yA2)}
                        label="Punto A en x = 2"
                        color={colA}
                        step={Math.abs(plot.y(0) - plot.y(10))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            yA2: snapTen(plot.uny(my)),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(6)}
                        y={plot.y(state.yB6)}
                        label="Punto B en x = 6"
                        color={colB}
                        step={Math.abs(plot.y(0) - plot.y(10))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            yB6: snapTen(plot.uny(my)),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(state.px)}
                        y={plot.y(state.py)}
                        label="Punto de corte P"
                        color={colP}
                        step={34}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            px: Math.max(X_MIN, Math.min(X_MAX, Math.round(plot.unx(mx)))),
                            py: snapTen(plot.uny(my)),
                            checked: false,
                          }))
                        }
                      />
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
