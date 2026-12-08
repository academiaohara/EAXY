"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { IsoCube } from "../naturales-1eso/shared";
import { checkJardin, es } from "./polinomios";

export { checkJardin };

type State = { x: number; checked: boolean };
const INITIAL: State = { x: 8, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: Math.round(num(s.x, 8, 1, 34) * 2) / 2, checked: s.checked === true };
};

// Jardín: 1 m = 6 px. Rectángulo con la esquina inferior izquierda en (24, 270).
const M = 6,
  GX = 24,
  GY = 270;
// Gráfica pequeña de A(x) = x(35 − x) a la derecha.
const AX0 = 290,
  AX1 = 466,
  AY0 = 270,
  AY1 = 90;
const ax = (x: number) => AX0 + (x / 35) * (AX1 - AX0);
const ay = (a: number) => AY0 - (a / 320) * (AY0 - AY1);

export default function B11Problemas() {
  const [state, setState] = useNotebookState("n4b-11", INITIAL, validate);
  const result = state.checked ? checkJardin(state.x) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Nombrar, expresar, operar",
      beats: 3,
      tutor: {
        say: ["Se llama x a lo desconocido, se expresan las demás medidas con x y se opera."],
        doubts: [{ id: "letra", label: "¿Qué llamo x?", message: "Lo más sencillo: la medida de la que dependen las demás." }],
      },
    },
    {
      title: "Un jardín rectangular",
      beats: 3,
      tutor: {
        say: ["Si el perímetro es 70, base + altura = 35: la altura es 35 − x."],
        doubts: [{ id: "grado", label: "¿Por qué sale grado 2?", message: "Porque el área multiplica dos medidas que dependen de x." }],
      },
    },
    {
      title: "Dinero que crece o se pierde",
      beats: 3,
      tutor: {
        say: ["Ganar un 11 % es multiplicar por 1,11; perder un 20 %, por 0,8."],
        doubts: [{ id: "dos-anos", label: "¿Y dos años seguidos?", message: "Se multiplica dos veces: 1,11 · 1,11 · x = 1,2321x." }],
      },
    },
    {
      title: "Reto: el jardín más grande",
      done: solved,
      tutor: {
        say: ["Arrastra la esquina del jardín (perímetro 70 m) hasta que su área sea la mayor posible."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Mira el punto en la gráfica de A(x) = 35x − x²: busca la cima." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-11" title="Del enunciado al polinomio" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · traducir">Nombrar, expresar, operar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Un ortoedro mide x, 2x y 5 cm.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="V = x \cdot 2x \cdot 5 = 10x^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="A = 2(x \cdot 2x + x \cdot 5 + 2x \cdot 5) = 4x^2 + 30x" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Con x = 3: V = 90 cm³ y A = 126 cm². El polinomio sirve para cualquier x.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ortoedro de aristas x, 2x y 5">
                    <IsoCube x={130} y={130} n={1} u={140} color={C.curve} />
                    <text x={200} y={292} textAnchor="middle" fontSize={16} fill={C.curve} fontFamily="Georgia, serif">
                      2x
                    </text>
                    <text x={112} y={205} textAnchor="end" fontSize={16} fill={C.curve} fontFamily="Georgia, serif">
                      5
                    </text>
                    <text x={318} y={150} fontSize={16} fill={C.curve} fontFamily="Georgia, serif">
                      x
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · geometría">Un jardín rectangular</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Un jardín rectangular de perímetro 70 m y base x.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Base + altura = 70 : 2 = 35, así que la altura es 35 − x.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="A(x) = x(35 - x) = 35x - x^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">El coeficiente de x² es −1: la gráfica de A es una parábola hacia abajo, con un máximo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Jardín de base x y altura 35 − x">
                    <rect x={60} y={90} width={220} height={140} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={2} />
                    <text x={170} y={252} textAnchor="middle" fontSize={16} fill={C.ink} fontFamily="Georgia, serif">
                      x
                    </text>
                    <text x={290} y={165} fontSize={16} fill={C.ink} fontFamily="Georgia, serif">
                      {beat >= 0 ? "35 − x" : "?"}
                    </text>
                    {beat >= 1 && (
                      <text x={170} y={165} textAnchor="middle" fontSize={18} fill={C.point} fontFamily="Georgia, serif">
                        35x − x²
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · porcentajes">Dinero que crece o se pierde</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se invierten x euros.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\text{gana un } 11\,\%: \; x + 0{,}11x = 1{,}11x" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\text{pierde un } 20\,\%: \; x - 0{,}2x = 0{,}8x" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\text{dos años al } 11\,\%: \; 1{,}11^2 x = 1{,}2321x" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras de x, 1,11x y 0,8x">
                    {[
                      [1, "x", C.curve, true],
                      [1.11, "1,11x", C.tangent, beat >= 0],
                      [0.8, "0,8x", C.derivative, beat >= 1],
                      [1.2321, "1,2321x", C.point, beat >= 2],
                    ].map(([k, t, col, on], i) =>
                      on ? (
                        <g key={t as string}>
                          <rect x={70} y={60 + i * 55} width={(k as number) * 260} height={34} rx={6} fill={`${col}33`} stroke={col as string} />
                          <text x={78 + (k as number) * 260} y={83 + i * 55} fontSize={15} fontFamily="Georgia, serif" fill={col as string}>
                            {t as string}
                          </text>
                        </g>
                      ) : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const w = state.x * M;
        const h = (35 - state.x) * M;
        const area = state.x * (35 - state.x);
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">El jardín más grande</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  El jardín tiene siempre <strong>70 m de perímetro</strong>. Arrastra su esquina para cambiar la base y busca el área <strong>mayor</strong>. A la derecha, su punto en A(x) = 35x − x².
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: jardín de área máxima" data-notebook-interactive="true">
                  <rect x={GX} y={GY - h} width={w} height={h} fill={`${ink}22`} stroke={ink} strokeWidth={2} pointerEvents="none" />
                  <text x={GX + w / 2} y={GY + 18} textAnchor="middle" fontSize={13} fill={C.ink} pointerEvents="none">
                    {es(state.x, 1)} m
                  </text>
                  {/* Gráfica de A(x) */}
                  <g pointerEvents="none">
                    <line x1={AX0} x2={AX1} y1={AY0} y2={AY0} stroke={C.ink} />
                    <line x1={AX0} x2={AX0} y1={AY0} y2={AY1 - 10} stroke={C.ink} />
                    <polyline
                      points={Array.from({ length: 71 }, (_, i) => i / 2)
                        .map((t) => `${ax(t).toFixed(1)},${ay(t * (35 - t)).toFixed(1)}`)
                        .join(" ")}
                      fill="none"
                      stroke={C.curve}
                      strokeWidth={2}
                    />
                    <circle cx={ax(state.x)} cy={ay(area)} r={6} fill={ink} />
                    <text x={AX0 + 4} y={AY1 - 16} fontSize={12} fill={C.muted}>
                      A (m²)
                    </text>
                    <text x={AX1} y={AY0 + 16} textAnchor="end" fontSize={12} fill={C.muted}>
                      x (m)
                    </text>
                  </g>
                  <DraggablePoint
                    x={GX + w}
                    y={GY - h}
                    label="Esquina del jardín"
                    color={ink}
                    step={M / 2}
                    onMove={(mx) => setState(() => ({ x: Math.max(1, Math.min(34, Math.round(((mx - GX) / M) * 2) / 2)), checked: false }))}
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
