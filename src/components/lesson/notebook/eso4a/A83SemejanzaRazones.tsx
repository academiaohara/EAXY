"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { IsoCube } from "../naturales-1eso/shared";
import { GeoBoard, Label, Poly } from "./semejanza-dibujo";
import { checkAmpliacionArea } from "./semejanza";

export { checkAmpliacionArea };

type State = { k: number; checked: boolean };
const INITIAL: State = { k: 1.5, checked: false };
const half = (v: number) => Math.round(v * 2) / 2;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { k: half(num(s.k, INITIAL.k, 0.5, 5.5)), checked: s.checked === true };
};

/** Figura en L de 3 casillas, en una caja de 2 × 2, con la esquina en el origen. */
const L_SHAPE: [number, number][] = [
  [0, 0],
  [2, 0],
  [2, 1],
  [1, 1],
  [1, 2],
  [0, 2],
];
const at = (o: [number, number], k: number) => L_SHAPE.map(([x, y]) => [o[0] + k * x, o[1] + k * y] as [number, number]);

export default function A83SemejanzaRazones() {
  const [state, setState] = useNotebookState("n4a-83", INITIAL, validate);
  const result = state.checked ? checkAmpliacionArea(state.k) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Las áreas, por k²",
      beats: 3,
      tutor: {
        say: ["Si los lados se multiplican por k, el área se multiplica por k · k = k²."],
        doubts: [{ id: "perimetro", label: "¿Y el perímetro?", message: "Es una longitud: se multiplica por k, no por k²." }],
      },
    },
    {
      title: "Los volúmenes, por k³",
      beats: 3,
      tutor: {
        say: ["En un cuerpo hay tres direcciones: largo, ancho y alto. Las tres se multiplican por k."],
        doubts: [{ id: "litros", label: "¿Vale para la capacidad?", message: "Sí: la capacidad es un volumen. Una jarra el doble de alta (y semejante) cabe 8 veces más." }],
      },
    },
    {
      title: "Usar las razones",
      beats: 3,
      tutor: {
        say: ["Para ir de un área a la otra se usa k²; para sacar k de dos áreas, se hace la raíz cuadrada."],
        doubts: [{ id: "escala", label: "¿Y con una escala?", message: "1 : 10 000 es k = 10 000 para longitudes: las áreas se multiplican por 10 000² = 100 000 000." }],
      },
    },
    {
      title: "Reto: nueve veces más área",
      done: solved,
      tutor: {
        say: ["Arrastra la esquina de la L morada para ampliarla desde O hasta que su área sea 27 u²."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "27 = 3 · 9. ¿Qué razón k tiene k² = 9?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-83" title="Razón de áreas y de volúmenes" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · áreas">Las áreas, por k²</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Un cuadrado de lado 1 ampliado con razón k:</p>
                  <Reveal at={0} beat={beat}>
                    <p>Con k = 2, su lado mide 2 y caben 2 · 2 = 4 cuadrados como el primero.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con k = 3, caben 3 · 3 = 9.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\text{longitudes} \times k \qquad \text{áreas} \times k^2" />
                    <Note tone="green">Pasa con cualquier figura, no solo con cuadrados: un broche de 12 cm² duplicado ocupa 12 · 4 = 48 cm².</Note>
                  </Reveal>
                </div>
                <div>
                  <GeoBoard label="Cuadrados de lado 1, 2 y 3">
                    {(b) => (
                      <>
                        {[1, 2, 3].map((k, i) => {
                          const x0 = [1.5, 4.5, 9.5][i]!;
                          if (k > 1 && beat < k - 2) return null;
                          return (
                            <g key={k}>
                              {Array.from({ length: k * k }, (_, j) => (
                                <rect
                                  key={j}
                                  x={b.px(x0 + (j % k))}
                                  y={b.py(2 + Math.floor(j / k) + 1)}
                                  width={20}
                                  height={20}
                                  fill={`${[C.curve, C.point, C.tangent][i]}33`}
                                  stroke={[C.curve, C.point, C.tangent][i]}
                                  pointerEvents="none"
                                />
                              ))}
                              <Label b={b} at={[x0 + k / 2, 2]} dy={18} text={`k = ${k}`} color={[C.curve, C.point, C.tangent][i]} bold />
                              <Label b={b} at={[x0 + k / 2, 2 + k]} dy={-8} text={`${k * k} u²`} color={[C.curve, C.point, C.tangent][i]} />
                            </g>
                          );
                        })}
                      </>
                    )}
                  </GeoBoard>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · volúmenes">Los volúmenes, por k³</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Ahora un cubo de arista 1:</p>
                  <Reveal at={0} beat={beat}>
                    <p>Con k = 2 caben 2 · 2 · 2 = 8 cubitos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con k = 3 caben 3 · 3 · 3 = 27.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\text{volúmenes} \times k^3" />
                    <Note tone="blue">Una maqueta 1 : 200: la superficie real es 200² = 40 000 veces la de la maqueta, y el volumen, 200³ = 8 000 000 veces.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cubos de arista 1, 2 y 3">
                    <IsoCube x={40} y={200} n={1} u={26} color={C.curve} />
                    <text x={53} y={262} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                      1
                    </text>
                    {beat >= 0 && (
                      <>
                        <IsoCube x={120} y={174} n={2} u={26} color={C.point} />
                        <text x={146} y={262} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>
                          8
                        </text>
                      </>
                    )}
                    {beat >= 1 && (
                      <>
                        <IsoCube x={260} y={148} n={3} u={26} color={C.tangent} />
                        <text x={299} y={262} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                          27
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · ejemplos">Usar las razones</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Dos rectángulos semejantes tienen 18 cm² y 50 cm². ¿Cuál es la razón de semejanza?</p>
                  <Reveal at={0} beat={beat}>
                    <p>El cociente de las áreas es k²:</p>
                    <Formula tex="k^2 = \dfrac{50}{18} = \dfrac{25}{9}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="k = \sqrt{\dfrac{25}{9}} = \dfrac{5}{3}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Comprobación con los lados: 3 · 5/3 = 5 y 6 · 5/3 = 10.</p>
                    <Note tone="red">Error frecuente: tomar 50/18 como razón de los lados. Eso es k², no k.</Note>
                  </Reveal>
                </div>
                <div>
                  <GeoBoard label="Rectángulos de 3 × 6 y 5 × 10">
                    {(b) => (
                      <>
                        <Poly b={b} pts={[[1, 1], [4, 1], [4, 7], [1, 7]]} color={C.curve} />
                        <Label b={b} at={[2.5, 4]} dy={5} text="18 cm²" color={C.curve} bold />
                        <Poly b={b} pts={[[8, 1], [13, 1], [13, 11], [8, 11]]} color={C.point} />
                        <Label b={b} at={[10.5, 6]} dy={5} text="50 cm²" color={C.point} bold />
                        {beat >= 2 && (
                          <>
                            <Label b={b} at={[2.5, 1]} dy={18} text="3" color={C.curve} />
                            <Label b={b} at={[1, 4]} dx={-8} dy={5} anchor="end" text="6" color={C.curve} />
                            <Label b={b} at={[10.5, 1]} dy={18} text="5" color={C.point} />
                            <Label b={b} at={[13, 6]} dx={8} dy={5} anchor="start" text="10" color={C.point} />
                          </>
                        )}
                      </>
                    )}
                  </GeoBoard>
                </div>
              </div>
            </>
          );

        const O: [number, number] = [1, 1];
        const big = at(O, state.k);
        const handle: [number, number] = [O[0] + 2 * state.k, O[1]];
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Nueve veces más área</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  La L azul ocupa 3 u². Arrastra la esquina de la L morada para ampliarla desde O hasta que su área sea <strong>27 u²</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <GeoBoard label="Reto: ampliar la L hasta 27 u²" interactive>
                  {(b) => (
                    <>
                      <Poly b={b} pts={big} color={solved ? C.tangent : C.point} />
                      <Poly b={b} pts={at(O, 1)} color={C.curve} />
                      <Label b={b} at={O} dx={-8} dy={16} anchor="end" text="O" color={C.ink} bold />
                      <DraggablePoint
                        x={b.px(handle[0])}
                        y={b.py(handle[1])}
                        label="Asa de la ampliación"
                        color={solved ? C.tangent : C.point}
                        step={20}
                        onMove={(mx) => {
                          // El asa es la esquina de abajo a la derecha de la L: está a 2k de O.
                          const k = half((b.unx(mx) - O[0]) / 2);
                          setState((s) => ({ ...s, k: Math.max(0.5, Math.min(5.5, k)), checked: false }));
                        }}
                      />
                    </>
                  )}
                </GeoBoard>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
