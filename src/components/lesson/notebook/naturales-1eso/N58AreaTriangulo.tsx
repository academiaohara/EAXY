"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { board, Dot, GridLines } from "./geo";

const U = 30,
  OX = 60,
  OY = 290;
const { px, py, unx, uny } = board(U, OX, OY);
const B1 = 1,
  B2 = 7,
  BY = 1;

type State = { x: number; y: number; checked: boolean };
const INITIAL: State = { x: 2, y: 7, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: Math.round(num(s.x, 2, 0, 10)), y: Math.round(num(s.y, 7, 2, 8)), checked: s.checked === true };
};

/** Reto: con la base de 6 cm fija, colocar el vértice para que el área sea 9 cm². */
export function checkTriangle(y: number) {
  const a = y - BY;
  const area = ((B2 - B1) * a) / 2;
  if (area === 9) return { ok: true, message: "Conseguido: base 6 y altura 3, 6 · 3 / 2 = 9 cm². Da igual hacia dónde muevas el vértice si se queda a esa altura." };
  return { ok: false, message: `Con base 6 y altura ${a}, el área es 6 · ${a} / 2 = ${area} cm².` };
}

const turn = (on: boolean, origin: string) => ({
  transform: on ? "rotate(180deg)" : "none",
  transformOrigin: origin,
  transition: "transform 0.9s ease, opacity 0.4s ease",
  opacity: on ? 1 : 0,
});

export default function N58AreaTriangulo() {
  const [state, setState] = useNotebookState("n1e-58", INITIAL, validate);
  const result = state.checked ? checkTriangle(state.y) : null;

  const pages: NotebookPage[] = [
    {
      title: "Mitad de un paralelogramo",
      beats: 2,
      tutor: {
        say: ["Dos triángulos iguales forman un paralelogramo: el triángulo es la mitad."],
        doubts: [
          {
            id: "altura",
            label: "¿Qué altura uso?",
            message: "La perpendicular desde el vértice opuesto hasta la base que elijas, o hasta su prolongación.",
          },
        ],
      },
    },
    {
      title: "Mover el vértice",
      beats: 2,
      tutor: {
        say: ["Si el vértice se mueve por una paralela a la base, la altura no cambia y el área tampoco."],
        doubts: [
          {
            id: "forma",
            label: "¿Pero la forma cambia?",
            message: "Sí: cambian los lados y los ángulos. El área solo depende de la base y de la altura.",
          },
        ],
      },
    },
    {
      title: "Triángulo rectángulo",
      beats: 2,
      tutor: {
        say: ["En un triángulo rectángulo, un cateto hace de base y el otro de altura."],
        doubts: [
          {
            id: "hipotenusa",
            label: "¿Y la altura sobre la hipotenusa?",
            message: "Se calcula igualando: hipotenusa por esa altura entre 2 tiene que dar el mismo área.",
          },
        ],
      },
    },
    {
      title: "Un triángulo equilátero",
      beats: 2,
      tutor: {
        say: ["Lado 10 cm y altura 8,66 cm: se multiplica la base por la altura, no un lado por otro."],
        doubts: [
          {
            id: "otra",
            label: "¿Puedo tomar otra base?",
            message: "Sí, cualquier lado, pero siempre con la altura que le corresponde.",
          },
        ],
      },
    },
    {
      title: "Reto: 9 cm²",
      done: result?.ok === true,
      tutor: {
        say: ["La base mide 6 cm. Arrastra el vértice V para que el triángulo tenga 9 cm² de área."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "6 · a / 2 = 9: ¿qué altura hace falta?",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-58"
      title="Área de un triángulo"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · dos triángulos iguales">Mitad de un paralelogramo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un triángulo de base b y altura a. La <strong>altura</strong> es perpendicular a la base.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se gira una copia y se junta: sale un paralelogramo de base b y altura a. El triángulo es la mitad.</p>
                    <Formula tex="A = \dfrac{b \cdot a}{2}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo y su copia girada formando un paralelogramo">
                    <g style={turn(beat >= 1, "240px 180px")}>
                      <path d="M80,250 L320,250 L160,110 Z" fill={`${C.secant}44`} stroke={C.secant} strokeWidth={2.4} />
                    </g>
                    <path d="M80,250 L320,250 L160,110 Z" fill={`${C.curve}44`} stroke={C.curve} strokeWidth={2.4} />
                    <line x1={160} x2={160} y1={110} y2={250} stroke={C.ink} strokeWidth={2} strokeDasharray="6 4" />
                    <text x={168} y={190} fontSize={16} fill={C.ink}>
                      a
                    </text>
                    <text x={200} y={274} textAnchor="middle" fontSize={16} fill={C.ink}>
                      b
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const tops = [100, 220, 380];
          return (
            <>
              <PageHeading eyebrow="Explicar · misma base, misma altura">Mover el vértice</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El vértice está sobre una recta paralela a la base.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si se desliza por esa recta, la altura sigue siendo la misma: los tres triángulos tienen la misma área.</p>
                    <Note tone="green">El área depende de la base y la altura, no de la forma.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres triángulos con la misma base y la misma altura">
                    <line x1={30} x2={460} y1={100} y2={100} stroke={C.muted} strokeWidth={2} strokeDasharray="6 4" />
                    {tops.slice(0, beat === 0 ? 1 : 3).map((t, i) => (
                      <path
                        key={t}
                        d={`M120,260 L300,260 L${t},100 Z`}
                        fill={i === 0 ? `${C.curve}33` : "none"}
                        stroke={[C.curve, C.secant, C.derivative][i]}
                        strokeWidth={2.4}
                      />
                    ))}
                    <text x={210} y={284} textAnchor="middle" fontSize={16} fill={C.ink}>
                      b
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · catetos">Triángulo rectángulo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Los <strong>catetos</strong> son perpendiculares: uno es la base y el otro, la altura.
                    </p>
                    <Formula tex="A = \dfrac{4 \cdot 3}{2} = 6\ \text{cm}^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Con la <strong>hipotenusa</strong> como base, el área es la misma:
                    </p>
                    <Formula tex="\dfrac{5 \cdot a}{2} = 6 \;\Rightarrow\; a = 2{,}4\ \text{cm}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo rectángulo de catetos 3 y 4">
                    <path d="M100,260 L300,260 L100,110 Z" fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2.4} />
                    <path d="M100,246 L114,246 L114,260" fill="none" stroke={C.ink} strokeWidth={1.5} />
                    <text x={200} y={284} textAnchor="middle" fontSize={16} fill={C.ink}>
                      4 cm
                    </text>
                    <text x={88} y={190} textAnchor="end" fontSize={16} fill={C.ink}>
                      3 cm
                    </text>
                    {beat >= 1 && (
                      <>
                        <line x1={100} y1={110} x2={300} y2={260} stroke={C.secant} strokeWidth={3.5} />
                        <text x={222} y={170} fontSize={16} fill={C.secant}>
                          5 cm
                        </text>
                        <line x1={100} y1={260} x2={172} y2={164} stroke={C.derivative} strokeWidth={2} strokeDasharray="6 4" />
                        <text x={140} y={232} fontSize={16} fill={C.derivative}>
                          a
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar · base y su altura">Un triángulo equilátero</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Lado 10 cm y altura 8,66 cm. Se toma un lado como base y la altura que cae sobre él.</p>
                    <Formula tex="A = \dfrac{10 \cdot 8{,}66}{2} = 43{,}3\ \text{cm}^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">10 · 10 / 2 = 50 sería un error: la altura es más corta que el lado.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo equilátero con su altura">
                    <path d="M120,270 L360,270 L240,62.15 Z" fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2.4} />
                    <line x1={240} x2={240} y1={62.15} y2={270} stroke={C.secant} strokeWidth={2.4} strokeDasharray="6 4" />
                    <text x={248} y={180} fontSize={15} fill={C.secant}>
                      8,66 cm
                    </text>
                    <text x={180} y={294} textAnchor="middle" fontSize={15} fill={C.ink}>
                      10 cm
                    </text>
                    {beat >= 1 && (
                      <text x={150} y={160} textAnchor="end" fontSize={15} fill={C.derivative}>
                        10 cm
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const { x, y } = state;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">9 cm²</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La base mide 6 cm. Arrastra el vértice V para que el triángulo tenga 9 cm² de área.</p>
                <p className="nb-caption">Cada cuadrícula es 1 cm.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: triángulo de base 6">
                  <GridLines u={U} ox={OX} oy={OY} cols={10} rows={8} />
                  <path
                    d={`M${px(B1)},${py(BY)} L${px(B2)},${py(BY)} L${px(x)},${py(y)} Z`}
                    fill={`${solved ? C.tangent : C.curve}44`}
                    stroke={solved ? C.tangent : C.curve}
                    strokeWidth={2.6}
                    pointerEvents="none"
                  />
                  <line x1={px(x)} x2={px(x)} y1={py(y)} y2={py(BY)} stroke={C.ink} strokeWidth={1.6} strokeDasharray="5 4" pointerEvents="none" />
                  {(x < B1 || x > B2) && (
                    <line x1={px(Math.min(x, B1))} x2={px(Math.max(x, B2))} y1={py(BY)} y2={py(BY)} stroke={C.muted} strokeWidth={1.6} strokeDasharray="5 4" />
                  )}
                  <Dot x={px(B1)} y={py(BY)} />
                  <Dot x={px(B2)} y={py(BY)} />
                  <DraggablePoint
                    x={px(x)}
                    y={py(y)}
                    label="V"
                    color={C.point}
                    step={U}
                    onMove={(mx, my) => setState((s) => ({ ...s, x: Math.max(0, Math.min(10, Math.round(unx(mx)))), y: Math.max(2, Math.min(8, Math.round(uny(my)))), checked: false }))}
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
