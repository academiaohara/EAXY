"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const CARTULINA_SRC = "/lesson/notebook/elementales-1-4esoa/cartulina-rectangulo.png";

function CartulinaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect
        x={x - 18}
        y={y - 12}
        width={36}
        height={24}
        rx={2}
        fill="#dbeafe"
        stroke={C.ink}
        strokeWidth={1.7}
      />
      <line x1={x - 18} y1={y} x2={x + 18} y2={y} stroke="#264e8238" strokeDasharray="3 3" />
      <line x1={x} y1={y - 12} x2={x} y2={y + 12} stroke="#264e8238" strokeDasharray="3 3" />
    </g>
  );
}

const MIN_C = -6;
const MAX_C = 6;

const hyperbolaFn = (k: number) => (x: number) => {
  if (Math.abs(x) < 0.15) return NaN;
  return k / x;
};

export type InversaHiperbolaState = {
  ay: number;
  by: number;
  cy: number;
  checked: boolean;
};

export const INITIAL_HIPERBOLA_4ESO: InversaHiperbolaState = {
  ay: 2,
  by: 4,
  cy: 2,
  checked: false,
};

const clampInt = (v: unknown, fb: number) => Math.round(num(v, fb, MIN_C, MAX_C));

const validate = (raw: unknown): InversaHiperbolaState => {
  const s = (raw ?? {}) as Partial<InversaHiperbolaState>;
  return {
    ay: clampInt(s.ay, INITIAL_HIPERBOLA_4ESO.ay),
    by: clampInt(s.by, INITIAL_HIPERBOLA_4ESO.by),
    cy: clampInt(s.cy, INITIAL_HIPERBOLA_4ESO.cy),
    checked: s.checked === true,
  };
};

/** Validador puro del reto de y = 6/x: A(1, 6), B(3, 2) y C(−2, −3). */
export function checkInversaHiperbola4Eso(ay: number, by: number, cy: number) {
  if (ay !== 6) {
    return {
      ok: false,
      message: `En x = 1 ha de ser y = 6 / 1 = 6 para que el producto x · y = 6, pero has puesto A en (1, ${es(ay)}).`,
    };
  }
  if (by !== 2) {
    return {
      ok: false,
      message: `En x = 3 ha de ser y = 6 / 3 = 2, pero has situado B en (3, ${es(by)}).`,
    };
  }
  if (cy > 0) {
    return {
      ok: false,
      message: `Como k = 6 > 0, la rama para x = −2 está en el 3.ᵉʳ cuadrante (y < 0), pero C tiene altura positiva (${es(cy)}).`,
    };
  }
  if (cy !== -3) {
    return {
      ok: false,
      message: `En x = −2 ha de ser y = 6 / (−2) = −3, pero has colocado C en (−2, ${es(cy)}).`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: A(1, 6), B(3, 2) y C(−2, −3) mantienen x · y = 6 y trazan las dos ramas de la hipérbola y = 6/x.",
  };
}

export default function A76InversaHiperbola() {
  const [state, setState] = useNotebookState("n4a-76", INITIAL_HIPERBOLA_4ESO, validate);
  const result = state.checked
    ? checkInversaHiperbola4Eso(state.ay, state.by, state.cy)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Cuando una sube, la otra baja",
      beats: 3,
      tutor: {
        say: ["En proporcionalidad inversa el producto x · y = k es constante: si duplicas x, y se reduce a la mitad."],
        doubts: [
          {
            id: "rectangulo",
            label: "¿Por qué los rectángulos tienen el mismo área?",
            message: "Su área es base · altura = x · y = k. En el ejemplo xy = 100, si un lado mide 25 cm, el otro mide 100 / 25 = 4 cm.",
          },
        ],
      },
    },
    {
      title: "Asíntotas vertical y horizontal",
      beats: 3,
      tutor: {
        say: ["La gráfica y = k/x nunca toca los ejes: x = 0 es asíntota vertical e y = 0 es asíntota horizontal."],
        doubts: [
          {
            id: "cerca-cero",
            label: "¿Qué ocurre al acercarse a x = 0?",
            message: "Por ejemplo en y = 1/x, para x = 0,01 sale y = 100. Cuanto más pequeño es x, mayor es |y|.",
          },
        ],
      },
    },
    {
      title: "Signo de k y valores exactos",
      beats: 3,
      tutor: {
        say: ["Si k > 0 las ramas están en el 1.ᵉʳ y 3.ᵉʳ cuadrantes; si k < 0 pasan al 2.º y 4.º cuadrantes."],
        doubts: [
          {
            id: "k-negativa",
            label: "¿Cuánto vale y = −2/x en x = −1/2?",
            message: "Dividir negativo entre negativo da positivo: −2 : (−1/2) = 4, así que (−0,5, 4) está en el 2.º cuadrante.",
          },
        ],
      },
    },
    {
      title: "Reto: construye la hipérbola y = 6/x",
      done: solved,
      tutor: {
        say: ["Ajusta A(1, 6), B(3, 2) y C(−2, −3) para que los tres puntos cumplan x · y = 6."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Sustituye cada abscisa en y = 6/x: para x = 1 sale 6, para x = 3 sale 2 y para x = −2 sale −3.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-76"
      title="4. Proporcionalidad inversa: y = k/x"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_HIPERBOLA_4ESO)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explorar · producto constante">Cuando una sube, la otra baja</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Los lados de todos los rectángulos de igual área cumplen <strong>x · y = k</strong>: son{" "}
                    <strong>inversamente proporcionales</strong>.
                  </p>
                  <Formula tex="y = \dfrac{k}{x} \quad (k \neq 0)" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      Con área <strong>12</strong>: (2, 6), (4, 3) y (6, 2) mantienen <strong>x · y = 12</strong>. Si x
                      se duplica, y pasa a la mitad.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      Su gráfica es una <strong>hipérbola</strong>. En un rectángulo de <strong>100 cm²</strong> con base
                      x = 25 cm, la altura es y = 100 / 25 = <strong>4 cm</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Rectángulos de área constante x · y = 12 sobre y = 12/x" xMin={0} xMax={8} yMin={0} yMax={8}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Sketch
                          src={CARTULINA_SRC}
                          x={plot.right - 38}
                          y={plot.top + 28}
                          w={44}
                          h={30}
                          fallback={<CartulinaFallback x={plot.right - 38} y={plot.top + 28} />}
                        />
                        <rect
                          x={plot.x(0)}
                          y={plot.y(6)}
                          width={plot.x(2) - plot.x(0)}
                          height={plot.y(0) - plot.y(6)}
                          fill="#1d5bbf1a"
                          stroke={C.curve}
                          strokeWidth={1.6}
                        />
                        <circle cx={plot.x(2)} cy={plot.y(6)} r={5} fill={C.curve} />
                        <Tag plot={plot} x={2} y={6} text="(2, 6)" color={C.curve} side={1} dy={-8} />
                        {beat >= 1 && (
                          <>
                            <rect
                              x={plot.x(0)}
                              y={plot.y(3)}
                              width={plot.x(4) - plot.x(0)}
                              height={plot.y(0) - plot.y(3)}
                              fill="#167a3f1a"
                              stroke={C.tangent}
                              strokeWidth={1.6}
                            />
                            <rect
                              x={plot.x(0)}
                              y={plot.y(2)}
                              width={plot.x(6) - plot.x(0)}
                              height={plot.y(0) - plot.y(2)}
                              fill="#7e3fa018"
                              stroke={C.point}
                              strokeWidth={1.6}
                            />
                            <circle cx={plot.x(4)} cy={plot.y(3)} r={5} fill={C.tangent} />
                            <circle cx={plot.x(6)} cy={plot.y(2)} r={5} fill={C.point} />
                            <Tag plot={plot} x={4} y={3} text="(4, 3)" color={C.tangent} side={1} dy={-8} />
                            <Tag plot={plot} x={6} y={2} text="(6, 2)" color={C.point} side={1} dy={-8} />
                          </>
                        )}
                        {beat >= 2 && (
                          <Curve
                            plot={plot}
                            f={(x) => (x > 1.4 ? 12 / x : NaN)}
                            color={C.curve}
                            width={3}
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

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Analizar · comportamiento límite">Asíntotas vertical y horizontal</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    En <strong>y = 6 / x</strong> la función no está definida en <strong>x = 0</strong> (no se puede
                    dividir entre cero).
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      <strong>Asíntota vertical x = 0</strong>: al acercarse x a 0, y crece sin límite (en y = 1/x, con x
                      = 0,01 resulta <strong>y = 100</strong>).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      <strong>Asíntota horizontal y = 0</strong>: cuando x es muy grande, 6/x se acerca a{" "}
                      <strong>0</strong> sin tocar el eje X. Y para x &lt; 0 aparece la rama simétrica.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Hipérbola y = 6/x y sus dos asíntotas x = 0 e y = 0" xMin={-6} xMax={6} yMin={-6} yMax={6}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve
                          plot={plot}
                          f={(x) => (x > 0.15 ? 6 / x : NaN)}
                          color={C.curve}
                        />
                        <circle cx={plot.x(1)} cy={plot.y(6)} r={4.5} fill={C.curve} />
                        <circle cx={plot.x(2)} cy={plot.y(3)} r={4.5} fill={C.curve} />
                        <circle cx={plot.x(6)} cy={plot.y(1)} r={4.5} fill={C.curve} />
                        {beat >= 1 && (
                          <>
                            <line
                              x1={plot.x(0)}
                              y1={plot.top}
                              x2={plot.x(0)}
                              y2={plot.bottom}
                              stroke={INK.red}
                              strokeDasharray="6 4"
                              strokeWidth={2.4}
                            />
                            <Tag plot={plot} x={0} y={5} text="x = 0" color={INK.red} side={1} dy={0} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <line
                              x1={plot.left}
                              y1={plot.y(0)}
                              x2={plot.right}
                              y2={plot.y(0)}
                              stroke={C.tangent}
                              strokeDasharray="6 4"
                              strokeWidth={2.2}
                            />
                            <Tag plot={plot} x={5.5} y={0} text="y = 0" color={C.tangent} side={-1} dy={-10} />
                            <Curve
                              plot={plot}
                              f={(x) => (x < -0.15 ? 6 / x : NaN)}
                              color={C.curve}
                            />
                            <circle cx={plot.x(-2)} cy={plot.y(-3)} r={4.5} fill={C.curve} />
                            <circle cx={plot.x(-6)} cy={plot.y(-1)} r={4.5} fill={C.curve} />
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
              <PageHeading eyebrow="Comparar · signo de k y divisores">Signo de k y valores exactos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El signo de <strong>k</strong> determina en qué cuadrantes están las dos ramas de la hipérbola:
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      <strong>k &gt; 0</strong> (como <em>y = 3/x</em>): ramas en el 1.ᵉʳ y 3.ᵉʳ cuadrantes. Para{" "}
                      <strong>x = 0,5</strong>, y = 3 / 0,5 = <strong>6</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      <strong>k &lt; 0</strong> (como <em>y = −2/x</em>): ramas en el 2.º y 4.º cuadrantes. Para{" "}
                      <strong>x = −0,5</strong>, y = −2 / (−0,5) = <strong>4</strong>. Truco: para{" "}
                      <em>y = 36/x</em>, toma divisores de 36 (como x = 9 ⇒ y = 4).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Comparación de y = 3/x (k > 0) e y = −2/x (k < 0)" xMin={-5} xMax={5} yMin={-6} yMax={7}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={hyperbolaFn(3)} color={C.curve} />
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(0.5)} cy={plot.y(6)} r={5} fill={C.curve} />
                            <Tag plot={plot} x={0.5} y={6} text="(0,5, 6)" color={C.curve} side={1} dy={0} />
                            <circle cx={plot.x(3)} cy={plot.y(1)} r={4.5} fill={C.curve} />
                            <Tag plot={plot} x={3} y={1} text="y = 3/x" color={C.curve} side={1} dy={-8} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Curve plot={plot} f={hyperbolaFn(-2)} color={C.point} dashed />
                            <circle cx={plot.x(-0.5)} cy={plot.y(4)} r={5} fill={C.point} />
                            <Tag plot={plot} x={-0.5} y={4} text="(−0,5, 4)" color={C.point} side={-1} dy={0} />
                            <Tag plot={plot} x={2} y={-1} text="y = −2/x" color={C.point} side={1} dy={16} />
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

        const kPreview = state.ay;
        const curveColor = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Reto: construye la hipérbola y = 6/x
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Construye las dos ramas de <strong>y = 6/x</strong> manteniendo el producto constante{" "}
                  <strong>x · y = 6</strong>:
                </p>
                <Note tone="blue">
                  1. Lleva <strong>A</strong> (en x = 1) hasta fijar k = 6.
                  <br />
                  2. Ajusta <strong>B</strong> (en x = 3) en la rama positiva.
                  <br />
                  3. Sitúa <strong>C</strong> (en x = −2) en la rama del 3.ᵉʳ cuadrante.
                </Note>
                <Formula tex={`k = 1 \\cdot (${es(kPreview)}) = ${es(kPreview)}`} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: construye y = 6/x" xMin={MIN_C} xMax={MAX_C} yMin={MIN_C} yMax={MAX_C}>
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Sketch
                          src={CARTULINA_SRC}
                          x={plot.right - 36}
                          y={plot.top + 28}
                          w={42}
                          h={28}
                          fallback={<CartulinaFallback x={plot.right - 36} y={plot.top + 28} />}
                        />
                        <line x1={plot.x(1)} y1={plot.top} x2={plot.x(1)} y2={plot.bottom} stroke="#5856d61f" />
                        <line x1={plot.x(3)} y1={plot.top} x2={plot.x(3)} y2={plot.bottom} stroke="#5856d61f" />
                        <line x1={plot.x(-2)} y1={plot.top} x2={plot.x(-2)} y2={plot.bottom} stroke="#5856d61f" />
                        {kPreview !== 0 && (
                          <rect
                            x={plot.x(0)}
                            y={plot.y(Math.max(0, kPreview))}
                            width={plot.x(1) - plot.x(0)}
                            height={Math.abs(plot.y(0) - plot.y(kPreview))}
                            fill="#1d5bbf14"
                            stroke="#1d5bbf44"
                          />
                        )}
                        <Curve
                          plot={plot}
                          f={hyperbolaFn(kPreview)}
                          color={curveColor}
                          dashed={!solved}
                        />
                        <Tag
                          plot={plot}
                          x={1}
                          y={state.ay}
                          text={`A(1, ${es(state.ay)})`}
                          color={curveColor}
                          side={1}
                          dy={state.ay >= 5 ? 16 : -10}
                        />
                        <Tag
                          plot={plot}
                          x={3}
                          y={state.by}
                          text={`B(3, ${es(state.by)})`}
                          color={solved ? C.tangent : C.secant}
                          side={1}
                          dy={-10}
                        />
                        <Tag
                          plot={plot}
                          x={-2}
                          y={state.cy}
                          text={`C(−2, ${es(state.cy)})`}
                          color={solved ? C.tangent : C.point}
                          side={-1}
                          dy={state.cy <= -5 ? -10 : 16}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(1)}
                        y={plot.y(state.ay)}
                        label="Punto A en x = 1"
                        color={curveColor}
                        step={Math.abs(plot.y(1) - plot.y(0))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            ay: clampInt(plot.uny(my), s.ay),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(3)}
                        y={plot.y(state.by)}
                        label="Punto B en x = 3"
                        color={solved ? C.tangent : C.secant}
                        step={Math.abs(plot.y(1) - plot.y(0))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            by: clampInt(plot.uny(my), s.by),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(-2)}
                        y={plot.y(state.cy)}
                        label="Punto C en x = −2"
                        color={solved ? C.tangent : C.point}
                        step={Math.abs(plot.y(1) - plot.y(0))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            cy: clampInt(plot.uny(my), s.cy),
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
