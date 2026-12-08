"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Line, PointOnCurve, Tag } from "../kit";
import { es, Feedback, num } from "./shared";

const area = (x: number) => (x < 0 || x > 10 ? NaN : x * (10 - x));
const frame = (x: number) => (x <= 0.15 ? NaN : 2 * x + 2 / x);
const light = (x: number) => (x < 0 || x > 7 ? NaN : 7 * x - x * x);
const sheet = (r: number) => (r <= 0.25 ? NaN : 8 / r + 2 * Math.PI * r * r);
/** Reto: caja sin tapa con una chapa de 12 × 12 recortando cuadrados de lado x. */
const box = (x: number) => (x < 0 || x > 6 ? NaN : x * (12 - 2 * x) ** 2);
const dBox = (x: number) => (12 - 2 * x) * (12 - 6 * x);

type State = { x: number; c: number; checked: boolean };
const INITIAL: State = { x: 2, c: 0.5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    x: num(s.x, 2, 0.5, 9.5),
    c: num(s.c, 0.5, 0.25, 5.75),
    checked: s.checked === true,
  };
};

/** Reto: el volumen de la caja es máximo al recortar cuadrados de lado 2. */
export function checkBox(c: number) {
  if (Math.abs(c - 2) < 1e-6)
    return {
      ok: true,
      message: "Conseguido: V′(x) = (12 − 2x)(12 − 6x) se anula en x = 2 (x = 6 deja la caja plana). V(2) = 2 · 8² = 128.",
    };
  return {
    ok: false,
    message:
      dBox(c) > 0
        ? `Con x = ${es(c)} la tangente todavía sube: si recortas un poco más, cabe más. Mueve P a la derecha.`
        : `Con x = ${es(c)} la tangente ya baja: la caja es demasiado alta y estrecha. Mueve P a la izquierda.`,
  };
}

export default function L15Optimizacion() {
  const [state, setState] = useNotebookState("d1b-15", INITIAL, validate);
  const result = state.checked ? checkBox(state.c) : null;

  const pages: NotebookPage[] = [
    {
      title: "Un rectángulo de 20 m de perímetro",
      beats: 3,
      tutor: {
        say: ["Optimizar es buscar el máximo o el mínimo de una magnitud. Empieza probando a mano."],
        doubts: [
          {
            id: "una-variable",
            label: "¿Por qué la altura es 10 − x?",
            message: "Porque el perímetro está fijado: 2x + 2y = 20.",
            detail: ["Despejando, y = 10 − x. Así el área depende de una sola variable."],
          },
        ],
      },
    },
    {
      title: "El método, con una ventana",
      beats: 4,
      beatMs: 3200,
      tutor: {
        say: ["Cuatro pasos. El primero es el difícil: escribir la función con una sola variable."],
        doubts: [
          {
            id: "dominio",
            label: "¿Por qué x > 0?",
            message: "Porque x es una longitud.",
            detail: ["Por eso la solución x = −1 de P′(x) = 0 se descarta."],
          },
        ],
      },
    },
    {
      title: "Cuando el dominio manda",
      beats: 3,
      tutor: {
        say: ["A veces el punto donde se anula la derivada no está permitido."],
        doubts: [
          {
            id: "extremo",
            label: "¿Por qué el máximo está en 4,5?",
            message: "Porque en [4,5; 5] la función solo decrece.",
            detail: ["A′(x) = 7 − 2x < 0 si x > 3,5. El mayor valor está en el primer punto del intervalo: A(4,5) = 11,25."],
          },
        ],
      },
    },
    {
      title: "Un depósito con la mínima chapa",
      beats: 4,
      beatMs: 3200,
      tutor: {
        say: ["Dos variables, r y h, y una condición: el volumen. Se despeja una y se sustituye."],
        doubts: [
          {
            id: "superficie",
            label: "¿De dónde sale 2πrh + 2πr²?",
            message: "Del lateral y de las dos tapas.",
            detail: ["El lateral desplegado es un rectángulo de 2πr por h. Cada tapa es un círculo de área πr²."],
          },
        ],
      },
    },
    {
      title: "Reto: la caja de mayor volumen",
      done: result?.ok === true,
      tutor: {
        say: ["Recorta las esquinas y dobla. ¿Cuánto hay que recortar para que quepa lo máximo?"],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "La base mide 12 − 2x y la altura, x.",
            detail: ["V(x) = x(12 − 2x)². En el máximo la tangente a V es horizontal."],
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="d1b-15"
      title="Problemas de optimización"
      level="1.º de Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const x = state.x,
            y = 10 - x,
            k = 15; // píxeles por metro
          return (
            <>
              <PageHeading eyebrow="Explorar · el mismo perímetro">El rectángulo de área máxima</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Todos estos rectángulos tienen 20 m de perímetro. Mueve P
                    para cambiar la base.
                  </p>
                  <svg className="nb-graph" viewBox="0 0 330 170" role="img" aria-label={`Rectángulo de base ${es(x)} y altura ${es(y)}`}>
                    <rect x={40} y={160 - y * k} width={x * k} height={y * k} fill="#1d5bbf14" stroke={C.curve} strokeWidth={2.5} />
                    <text x={40 + (x * k) / 2} y={168 - y * k - 14} textAnchor="middle" fontSize={15} fill={C.curve}>
                      x = {es(x)}
                    </text>
                    <text x={48 + x * k} y={165 - (y * k) / 2} fontSize={15} fill={C.curve}>
                      10 − x = {es(y)}
                    </text>
                  </svg>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`A(x)=x\,(10-x)=10x-x^2`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`A'(x)=10-2x=0\ \Rightarrow\ x=5,\ A=25\ \text{m}^2`} />
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Área del rectángulo según su base" xMin={-0.5} xMax={10.5} yMin={-2} yMax={29} xLabel="x" yLabel="A">
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={area} />
                        {beat >= 2 && <Line plot={plot} through={[5, 25]} slope={0} color={C.tangent} dashed />}
                        <PointOnCurve plot={plot} f={area} x={x} name="P" color={C.curve} side={-1} min={0.5} max={9.5} step={0.5} onMove={(x) => setState((s) => ({ ...s, x }))} />
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">El área máxima es la de un cuadrado de lado 5.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Método · cuatro pasos">Una ventana de 1 m² con el mínimo perfil</PageHeading>
              <div className="nb-columns">
                <div>
                  {[
                    [String.raw`xy=1\ \Rightarrow\ y=\tfrac1x,\qquad P(x)=2x+\tfrac2x`, "1. Variable y función a optimizar."],
                    [String.raw`x>0`, "2. Dominio: es una longitud."],
                    [String.raw`P'(x)=2-\tfrac{2}{x^2}=0\ \Rightarrow\ x=1`, "3. Derivar e igualar a 0."],
                    [String.raw`P''(x)=\tfrac{4}{x^3},\ P''(1)=4>0`, "4. Comprobar: es un mínimo. P(1) = 4 m."],
                  ].map(([tex, why], i) => (
                    <Reveal key={i} at={i} beat={beat}>
                      <div className="nb-step" data-current={i === beat || undefined}>
                        <Formula tex={tex!} />
                        <p className="nb-caption">{why}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
                <div>
                  <CartesianPlane label="Perfil de la ventana según su base: 2x + 2/x" xMin={-0.2} xMax={4.2} yMin={-0.5} yMax={10} xLabel="x" yLabel="P">
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={frame} />
                        {beat >= 3 && (
                          <>
                            <Line plot={plot} through={[1, 4]} slope={0} color={C.tangent} dashed />
                            <circle cx={plot.x(1)} cy={plot.y(4)} r={6} fill={C.point} />
                            <Tag plot={plot} x={1} y={4} text="mínimo: un cuadrado" color={C.point} side={1} dy={24} />
                          </>
                        )}
                      </>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Atención · el dominio">Cuando el dominio manda</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Ventanas con 14 m de perfil: y = 7 − x y la luz es
                    A(x) = 7x − x².
                  </p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`A'(x)=7-2x=0\ \Rightarrow\ x=3{,}5`} />
                    <p className="nb-caption">Sin restricciones, A = 12,25 m².</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Pero la pared mide 2,5 × 5 m: y ≤ 2,5 obliga a x ≥ 4,5, y
                      x ≤ 5. El dominio es [4,5; 5] y 3,5 se queda fuera.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">En [4,5; 5] A decrece: el máximo está en el extremo, A(4,5) = 11,25 m².</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Luz de la ventana con el dominio permitido sombreado" xMin={-0.3} xMax={7.3} yMin={-1} yMax={14} xLabel="x" yLabel="A">
                    {(plot) => (
                      <>
                        {beat >= 1 && <rect x={plot.x(4.5)} y={plot.top} width={plot.x(5) - plot.x(4.5)} height={plot.bottom - plot.top} fill="#167a3f22" />}
                        <Curve plot={plot} f={light} />
                        <circle cx={plot.x(3.5)} cy={plot.y(12.25)} r={5.5} fill={beat >= 1 ? "#fff" : C.point} stroke={C.point} strokeWidth={2} />
                        {beat >= 2 && (
                          <>
                            <Curve plot={plot} f={(x) => (x < 4.5 || x > 5 ? NaN : light(x))} color={C.tangent} width={5} />
                            <circle cx={plot.x(4.5)} cy={plot.y(11.25)} r={6} fill={C.tangent} />
                            <Tag plot={plot} x={4.5} y={11.25} text="11,25" color={C.tangent} side={1} dy={-12} />
                          </>
                        )}
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">Verde: los valores de x que caben en la pared.</p>
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Aplicar · dos variables y una condición">Depósito cilíndrico de 4 m³</PageHeading>
              <div className="nb-columns">
                <div>
                  {[
                    [String.raw`\pi r^2h=4\ \Rightarrow\ h=\frac{4}{\pi r^2}`, "La condición permite despejar h."],
                    [String.raw`S=2\pi rh+2\pi r^2=\frac8r+2\pi r^2`, "Chapa: lateral y dos tapas."],
                    [String.raw`S'(r)=-\frac{8}{r^2}+4\pi r=0\ \Rightarrow\ r=\sqrt[3]{2/\pi}\approx0{,}86`, "Se deriva y se iguala a 0."],
                    [String.raw`S''(r)=\frac{16}{r^3}+4\pi>0`, "Es un mínimo. Y h = 2r ≈ 1,72 m."],
                  ].map(([tex, why], i) => (
                    <Reveal key={i} at={i} beat={beat}>
                      <div className="nb-step" data-current={i === beat || undefined}>
                        <Formula tex={tex!} />
                        <p className="nb-caption">{why}</p>
                      </div>
                    </Reveal>
                  ))}
                </div>
                <div>
                  <CartesianPlane label="Chapa del depósito según el radio" xMin={-0.1} xMax={2.6} yMin={-2} yMax={45} xLabel="r" yLabel="S">
                    {(plot) => {
                      const r0 = Math.cbrt(2 / Math.PI);
                      return (
                        <>
                          <Curve plot={plot} f={sheet} />
                          {beat >= 2 && (
                            <>
                              <Line plot={plot} through={[r0, sheet(r0)]} slope={0} color={C.tangent} dashed />
                              <circle cx={plot.x(r0)} cy={plot.y(sheet(r0))} r={6} fill={C.point} />
                              <Tag plot={plot} x={r0} y={sheet(r0)} text="S ≈ 13,95 m²" color={C.point} side={1} dy={24} />
                            </>
                          )}
                        </>
                      );
                    }}
                  </CartesianPlane>
                  <p className="nb-caption">Con radios pequeños el depósito es muy alto; con grandes, las tapas son enormes.</p>
                </div>
              </div>
            </>
          );
        const c = state.c,
          k = 12; // píxeles por unidad de chapa
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">
              La caja de mayor volumen
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  De una chapa de 12 × 12 se recortan cuatro cuadrados de lado x
                  y se doblan los bordes. Arrastra P hasta el volumen máximo.
                </p>
                <svg className="nb-graph" viewBox="0 0 330 160" role="img" aria-label={`Chapa con esquinas recortadas de lado ${es(c)}`}>
                  <g transform="translate(20 6)">
                    <path
                      d={`M ${c * k} 0 H ${(12 - c) * k} V ${c * k} H ${12 * k} V ${(12 - c) * k} H ${(12 - c) * k} V ${12 * k} H ${c * k} V ${(12 - c) * k} H 0 V ${c * k} H ${c * k} Z`}
                      fill="#1d5bbf14"
                      stroke={C.curve}
                      strokeWidth={2}
                    />
                    <rect x={c * k} y={c * k} width={(12 - 2 * c) * k} height={(12 - 2 * c) * k} fill="none" stroke={C.curve} strokeDasharray="5 4" />
                    <text x={(c * k) / 2} y={c * k + 16} textAnchor="middle" fontSize={13} fill={C.secant}>
                      x
                    </text>
                  </g>
                  <text x={186} y={60} fontSize={15} fill={C.ink}>
                    base: {es(12 - 2 * c)} × {es(12 - 2 * c)}
                  </text>
                  <text x={186} y={84} fontSize={15} fill={C.ink}>
                    altura: {es(c)}
                  </text>
                </svg>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: volumen de la caja según el recorte" xMin={-0.3} xMax={6.3} yMin={-8} yMax={145} xLabel="x" yLabel="V">
                  {(plot) => (
                    <>
                      <Curve plot={plot} f={box} />
                      <Line plot={plot} through={[c, box(c)]} slope={dBox(c)} color={C.point} />
                      <PointOnCurve plot={plot} f={box} x={c} name="P" color={C.curve} side={-1} min={0.25} max={5.75} step={0.25} onMove={(c) => setState((s) => ({ ...s, c, checked: false }))} />
                    </>
                  )}
                </CartesianPlane>
                <p className="nb-caption">P se mueve de 0,25 en 0,25. Morado: la tangente a V en P.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
