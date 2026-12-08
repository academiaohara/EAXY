"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const COCHE_SRC = "/lesson/notebook/lineales-2-4esoa/coche-teledirigido.png";
const MONTANA_SRC = "/lesson/notebook/lineales-2-4esoa/montana-termometro.png";
const FACTURA_SRC = "/lesson/notebook/lineales-2-4esoa/factura-llamada.png";

function CocheFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 18} y={y - 6} width={36} height={14} rx={4} fill="#dbeafe" stroke={C.ink} strokeWidth={1.6} />
      <path d={`M${x - 11},${y - 6} L${x - 5},${y - 14} H${x + 8} L${x + 13},${y - 6}`} fill="#eff6ff" stroke={C.ink} strokeWidth={1.5} />
      <circle cx={x - 10} cy={y + 10} r={4.5} fill="#ffffff" stroke={C.ink} strokeWidth={1.7} />
      <circle cx={x + 10} cy={y + 10} r={4.5} fill="#ffffff" stroke={C.ink} strokeWidth={1.7} />
    </g>
  );
}

function MontanaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <polygon
        points={`${x - 22},${y + 14} ${x - 4},${y - 14} ${x + 8},${y + 2} ${x + 15},${y - 6} ${x + 24},${y + 14}`}
        fill="#e0f2fe"
        stroke={C.ink}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <path d={`M${x - 9},${y - 6} L${x - 4},${y - 14} L${x + 1},${y - 6}`} fill="#ffffff" stroke={C.ink} strokeWidth={1.3} />
    </g>
  );
}

export function FacturaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 14} y={y - 19} width={28} height={38} rx={4} fill="#eef2ff" stroke={C.ink} strokeWidth={1.6} />
      <rect x={x - 9} y={y - 13} width={18} height={18} rx={2} fill="#ffffff" stroke={C.curve} strokeWidth={1.2} />
      <circle cx={x} cy={y + 12} r={2} fill={C.ink} />
    </g>
  );
}

const H_MIN = 0;
const H_MAX = 2160;
const T_MIN = -2;
const T_MAX = 12;

const snapH = (v: number) => Math.max(H_MIN, Math.min(H_MAX, Math.round(v / 180) * 180));
const snapT = (v: number) => Math.max(T_MIN, Math.min(T_MAX, Math.round(v)));

type State = { t360: number; t1080: number; h0: number; checked: boolean };
const INITIAL: State = { t360: 5, t1080: 8, h0: 1260, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    t360: snapT(num(s.t360, INITIAL.t360, T_MIN, T_MAX)),
    t1080: snapT(num(s.t1080, INITIAL.t1080, T_MIN, T_MAX)),
    h0: snapH(num(s.h0, INITIAL.h0, H_MIN, H_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del modelo lineal de temperatura con la altura:
 * T(h) = 10 − h/180 (baja 2 °C cada 360 m).
 */
export function checkModeloMontana4Eso(t360: number, t1080: number, h0: number) {
  if (t360 !== 8) {
    return {
      ok: false,
      message: `A 360 m la temperatura baja 2 °C desde los 10 °C del nivel del mar (10 − 2 = 8 °C), pero has situado A en ${es(t360)} °C.`,
    };
  }
  if (t1080 !== 4) {
    return {
      ok: false,
      message: `Con T = 10 − h/180, a 1 080 m corresponde 10 − 1 080/180 = 4 °C, no ${es(t1080)} °C.`,
    };
  }
  if (h0 !== 1800) {
    return {
      ok: false,
      message: `La temperatura alcanza 0 °C cuando 10 − h/180 = 0, es decir, a h = 1 800 m (has situado C en ${es(h0)} m).`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: T = 10 − h/180 pasa por A(360; 8), da 4 °C a 1 080 m y baja de 0 °C a partir de 1 800 m.",
  };
}

export default function A70LinealProblemas() {
  const [state, setState] = useNotebookState("n4a-70", INITIAL, validate);
  const result = state.checked
    ? checkModeloMontana4Eso(state.t360, state.t1080, state.h0)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Dar con m y n en un problema",
      beats: 3,
      tutor: {
        say: ["En todo problema lineal, n es el valor inicial (cuando x = 0) y m es el cambio por cada unidad de x."],
        doubts: [
          {
            id: "unidades",
            label: "¿Por qué en el coche pasamos 1 min a 60 s?",
            message: "Porque la velocidad viene en m/s: t debe medirse en segundos para multiplicar por 3 m/s.",
          },
        ],
      },
    },
    {
      title: "Despejar y hallar la pendiente desde una tabla",
      beats: 3,
      tutor: {
        say: ["Si conoces la factura total, sustituye y y despeja t; si tienes una tabla, calcula m = Δy / Δx."],
        doubts: [
          {
            id: "despejar",
            label: "¿Cómo despejo t en 18 + 15t = 70,50?",
            message: "Resta el fijo (70,50 − 18 = 52,50) y divide entre el precio por hora: 52,50 : 15 = 3,5 h.",
          },
        ],
      },
    },
    {
      title: "Comparar dos tarifas lineales",
      beats: 3,
      tutor: {
        say: ["Iguala las dos expresiones para encontrar el instante en que cuestan lo mismo."],
        doubts: [
          {
            id: "conviene",
            label: "¿Cómo sé cuál conviene antes y después del corte?",
            message: "Prueba un valor antes del corte (t = 5 min: B es más barata) y otro después (t = 20 min: A cuesta menos).",
          },
        ],
      },
    },
    {
      title: "Reto: temperatura en la montaña",
      done: solved,
      tutor: {
        say: ["Cada 360 m la temperatura baja 2 °C desde 10 °C: ajusta A (360 m), B (1 080 m) y el corte C con 0 °C."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "T(360) = 8 °C, T(1 080) = 10 − 6 = 4 °C, y T = 0 cuando h = 10 · 180 = 1 800 m.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-70"
      title="Problemas con funciones lineales"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · de la situación a la fórmula">Dar con m y n en un problema</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Identifica <strong>x</strong> (variable independiente) e <strong>y</strong> (dependiente):{" "}
                    <strong>n</strong> es el valor inicial (en x = 0) y <strong>m</strong> el cambio por unidad.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      Un coche teledirigido parte a <strong>2 m</strong> de Manuela y se aleja a <strong>3 m/s</strong>:
                    </Note>
                    <Formula tex="y = 2 + 3t" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Al cabo de 1 minuto (t = 60 s):</p>
                    <Formula tex="y(60) = 2 + 3 \cdot 60 = 182\text{ m}" />
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Distancia del coche teledirigido en función del tiempo"
                    xMin={0}
                    xMax={65}
                    yMin={0}
                    yMax={200}
                    xLabel="s"
                    yLabel="m"
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Sketch
                          src={COCHE_SRC}
                          x={plot.left + 44}
                          y={plot.top + 28}
                          w={54}
                          h={36}
                          fallback={<CocheFallback x={plot.left + 44} y={plot.top + 28} />}
                        />
                        <circle cx={plot.x(0)} cy={plot.y(2)} r={5.5} fill={C.point} />
                        <Tag plot={plot} x={0} y={2} text="(0, 2)" color={C.point} side={1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0, 2]} slope={3} color={C.curve} />
                            <Tag plot={plot} x={25} y={77} text="y = 2 + 3t" color={C.curve} side={-1} dy={-12} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(60)} cy={plot.y(182)} r={5.5} fill={C.tangent} />
                            <Tag plot={plot} x={60} y={182} text="(60, 182)" color={C.tangent} side={-1} dy={16} />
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

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · calcular x conocida y">Despejar y hallar la pendiente</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un fontanero cobra <strong>18 €</strong> de desplazamiento (<em>n</em>) y <strong>15 €/h</strong> (
                    <em>m</em>): <strong>y = 18 + 15t</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\text{2 h: } y = 18 + 15\cdot 2 = 48\text{ euros}" />
                    <Formula tex="18 + 15t = 70{,}50 \;\Rightarrow\; t = \dfrac{52{,}50}{15} = 3{,}5\text{ h}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      Si dan una tabla (montaña: 0 m → 10 °C; 360 m → 8 °C), la pendiente es{" "}
                      <strong>m = (8 − 10)/360 = −1/180</strong>, luego <strong>T = 10 − h/180</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Factura del fontanero: y = 18 + 15t"
                    xMin={0}
                    xMax={5}
                    yMin={0}
                    yMax={90}
                    xLabel="h"
                    yLabel="€"
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 18]} slope={15} color={C.curve} />
                        <circle cx={plot.x(0)} cy={plot.y(18)} r={5.5} fill={C.point} />
                        <Tag plot={plot} x={0} y={18} text="(0, 18)" color={C.point} side={1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(2)} cy={plot.y(48)} r={5.5} fill={C.tangent} />
                            <Tag plot={plot} x={2} y={48} text="(2, 48)" color={C.tangent} side={-1} dy={-10} />
                            <circle cx={plot.x(3.5)} cy={plot.y(70.5)} r={5.5} fill={INK.red} />
                            <Tag plot={plot} x={3.5} y={70.5} text="(3,5; 70,5)" color={INK.red} side={-1} dy={16} />
                          </>
                        )}
                        {beat >= 2 && (
                          <Sketch
                            src={MONTANA_SRC}
                            x={plot.right - 34}
                            y={plot.bottom - 26}
                            w={48}
                            h={32}
                            fallback={<MontanaFallback x={plot.right - 34} y={plot.bottom - 26} />}
                          />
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
              <PageHeading eyebrow="Explicar · punto de corte">Comparar dos tarifas lineales</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Compañía <strong>A</strong>: 0,30 € fijos + 0,20 €/min (<em>y<sub>A</sub> = 0,30 + 0,20t</em>).
                    <br />
                    Compañía <strong>B</strong>: 0,22 €/min sin fijo (<em>y<sub>B</sub> = 0,22t</em>).
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      En t = 5 min: <strong>A</strong> cuesta <strong>1,30 €</strong> y <strong>B</strong> cuesta{" "}
                      <strong>1,10 €</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="0{,}30 + 0{,}20t = 0{,}22t \;\Rightarrow\; 0{,}02t = 0{,}30 \;\Rightarrow\; t = 15\text{ min}" />
                    <Note tone="green">
                      A los 15 min ambas cuestan 3,30 €. Antes conviene B; después, A.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Comparación de tarifas A y B"
                    xMin={0}
                    xMax={25}
                    yMin={0}
                    yMax={6}
                    xLabel="min"
                    yLabel="€"
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Sketch
                          src={FACTURA_SRC}
                          x={plot.right - 30}
                          y={plot.bottom - 30}
                          w={36}
                          h={48}
                          fallback={<FacturaFallback x={plot.right - 30} y={plot.bottom - 30} />}
                        />
                        <Line plot={plot} through={[0, 0.3]} slope={0.2} color={C.curve} />
                        <Tag plot={plot} x={22} y={4.7} text="A: 0,30 + 0,20t" color={C.curve} side={-1} dy={18} />
                        <Line plot={plot} through={[0, 0]} slope={0.22} color={C.point} />
                        <Tag plot={plot} x={10} y={2.2} text="B: 0,22t" color={C.point} side={1} dy={16} />
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(5)} cy={plot.y(1.3)} r={4.5} fill={C.curve} />
                            <circle cx={plot.x(5)} cy={plot.y(1.1)} r={4.5} fill={C.point} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(15)} cy={plot.y(3.3)} r={6} fill={C.tangent} />
                            <Tag plot={plot} x={15} y={3.3} text="(15; 3,30)" color={C.tangent} side={-1} dy={-12} />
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

        const slopeA = (state.t360 - 10) / 360;
        const colA = solved ? C.tangent : C.curve;
        const colB = solved ? C.tangent : C.point;
        const colC = solved ? C.tangent : INK.red;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Temperatura en la montaña
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Al subir una montaña parte de <strong>10 °C a 0 m</strong> y baja <strong>2 °C cada 360 m</strong> (
                  <em>T = 10 − h/180</em>).
                </p>
                <Note tone="blue">
                  1. Ajusta <strong>A</strong> (en h = 360 m) a su temperatura.
                  <br />
                  2. Sitúa <strong>B</strong> (en h = 1 080 m) sobre la gráfica.
                  <br />
                  3. Lleva <strong>C</strong> (sobre T = 0 °C) a la altura desde la que hiela.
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
                  label="Reto: temperatura T según la altura h"
                  xMin={H_MIN}
                  xMax={H_MAX}
                  yMin={T_MIN}
                  yMax={T_MAX}
                  xLabel="m"
                  yLabel="°C"
                >
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Sketch
                          src={MONTANA_SRC}
                          x={plot.right - 34}
                          y={plot.top + 24}
                          w={50}
                          h={34}
                          fallback={<MontanaFallback x={plot.right - 34} y={plot.top + 24} />}
                        />
                        <line x1={plot.x(360)} y1={plot.top} x2={plot.x(360)} y2={plot.bottom} stroke="#5856d61f" />
                        <line x1={plot.x(1080)} y1={plot.top} x2={plot.x(1080)} y2={plot.bottom} stroke="#5856d61f" />
                        <Line plot={plot} through={[0, 10]} slope={slopeA} color={colA} dashed={!solved} />
                        <circle cx={plot.x(0)} cy={plot.y(10)} r={5.5} fill={C.ink} />
                        <Tag plot={plot} x={0} y={10} text="(0, 10)" color={C.ink} side={1} dy={-8} />
                        <Tag
                          plot={plot}
                          x={360}
                          y={state.t360}
                          text={`A(360, ${es(state.t360)})`}
                          color={colA}
                          side={1}
                          dy={state.t360 >= 11 ? 18 : -10}
                        />
                        <Tag
                          plot={plot}
                          x={1080}
                          y={state.t1080}
                          text={`B(1 080, ${es(state.t1080)})`}
                          color={colB}
                          side={1}
                          dy={state.t1080 >= 11 ? 18 : -10}
                        />
                        <Tag
                          plot={plot}
                          x={state.h0}
                          y={0}
                          text={`C(${es(state.h0)}, 0)`}
                          color={colC}
                          side={state.h0 >= 1620 ? -1 : 1}
                          dy={-12}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(360)}
                        y={plot.y(state.t360)}
                        label="Punto A en h = 360 m"
                        color={colA}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            t360: snapT(plot.uny(my)),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(1080)}
                        y={plot.y(state.t1080)}
                        label="Punto B en h = 1 080 m"
                        color={colB}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            t1080: snapT(plot.uny(my)),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(state.h0)}
                        y={plot.y(0)}
                        label="Punto C en T = 0 °C"
                        color={colC}
                        step={Math.abs(plot.x(180) - plot.x(0))}
                        onMove={(mx) =>
                          setState((s) => ({
                            ...s,
                            h0: snapH(plot.unx(mx)),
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
