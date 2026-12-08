"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { board, GridLines } from "./geo";

const U = 30,
  OX = 60,
  OY = 290;
const { px, py, unx, uny } = board(U, OX, OY);

type State = { w: number; h: number; checked: boolean };
const INITIAL: State = { w: 7, h: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { w: Math.round(num(s.w, 7, 1, 9)), h: Math.round(num(s.h, 1, 1, 8)), checked: s.checked === true };
};

/** Reto: de todos los rectángulos de perímetro 16, el de mayor área. */
export function checkMaxArea(w: number, h: number) {
  const p = 2 * (w + h),
    a = w * h;
  if (p !== 16) return { ok: false, message: `Este rectángulo tiene ${p} cm de perímetro: tiene que tener 16 cm.` };
  if (w === 4 && h === 4)
    return { ok: true, message: "Conseguido: el cuadrado de 4 × 4. Perímetro 16 cm y área 16 cm², la mayor de todos los rectángulos de perímetro 16." };
  return { ok: false, message: `Perímetro 16 cm y área ${a} cm². Hay otro rectángulo con el mismo perímetro y más área.` };
}

/** Desplaza o gira un grupo con transición, para animar el paso de una figura a otra. */
const move = (on: boolean, transform: string, origin = "0px 0px") => ({
  transform: on ? transform : "none",
  transformOrigin: origin,
  transition: "transform 0.9s ease, opacity 0.4s ease",
  opacity: on ? 1 : 0,
});

export default function N57AreasCuadrilateros() {
  const [state, setState] = useNotebookState("n1e-57", INITIAL, validate);
  const result = state.checked ? checkMaxArea(state.w, state.h) : null;

  const pages: NotebookPage[] = [
    {
      title: "Área y perímetro",
      beats: 3,
      tutor: {
        say: ["El perímetro mide el contorno, en centímetros; el área mide la superficie, en centímetros cuadrados."],
        doubts: [
          {
            id: "relacion",
            label: "¿A más perímetro, más área?",
            message: "No siempre: dos figuras con el mismo perímetro pueden tener áreas muy distintas.",
          },
          {
            id: "medir",
            label: "¿Medida directa o indirecta?",
            message: "Directa si se mide con la regla; indirecta si se calcula a partir de otras medidas, como el área con una fórmula.",
          },
        ],
      },
    },
    {
      title: "Rectángulo y cuadrado",
      beats: 2,
      tutor: {
        say: ["En un rectángulo caben b filas de a cuadrados: base por altura."],
        doubts: [
          {
            id: "cuadrado",
            label: "¿Y el cuadrado?",
            message: "Es un rectángulo con base y altura iguales: l · l = l².",
          },
        ],
      },
    },
    {
      title: "Paralelogramo",
      beats: 3,
      tutor: {
        say: ["Si se corta un triángulo de un lado y se pega en el otro, el paralelogramo se convierte en un rectángulo."],
        doubts: [
          {
            id: "lado",
            label: "¿Por qué no lado por base?",
            message: "Porque el lado inclinado es más largo que la altura. Lo que cuenta es la distancia entre los lados paralelos.",
          },
        ],
      },
    },
    {
      title: "Rombo",
      beats: 2,
      tutor: {
        say: ["El rombo ocupa justo la mitad del rectángulo que forman sus diagonales."],
        doubts: [
          {
            id: "lado",
            label: "¿Vale también base por altura?",
            message: "Sí, el rombo es un paralelogramo. Con las diagonales suele ser más cómodo.",
          },
        ],
      },
    },
    {
      title: "Trapecio",
      beats: 2,
      tutor: {
        say: ["Dos trapecios iguales, uno girado, forman un paralelogramo de base b + b′."],
        doubts: [
          {
            id: "rectangulo",
            label: "¿Y si las dos bases son iguales?",
            message: "Entonces es un paralelogramo: (b + b) · a / 2 = b · a.",
          },
        ],
      },
    },
    {
      title: "Reto: la mayor área",
      done: result?.ok === true,
      tutor: {
        say: ["Arrastra la esquina para conseguir el rectángulo de perímetro 16 cm con la mayor área posible."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Con perímetro 16, base más altura suman 8. Prueba varios repartos y cuenta los cuadrados.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-57"
      title="Medidas en los cuadriláteros"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const g = board(32, 48, 280);
          return (
            <>
              <PageHeading eyebrow="Explicar · contorno y superficie">Área y perímetro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El <strong>perímetro</strong> es la longitud del contorno: se suman los lados.
                    </p>
                    <Formula tex="P = 4 + 3 + 4 + 3 = 14\ \text{cm}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      El <strong>área</strong> es la superficie de dentro: cuántos cuadrados de 1 cm² caben.
                    </p>
                    <Formula tex="A = 12\ \text{cm}^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">El rectángulo de 6 × 1 también tiene 14 cm de perímetro, pero solo 6 cm² de área.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectángulo con su perímetro y su área">
                    <GridLines u={32} ox={48} oy={280} cols={12} rows={6} />
                    {beat >= 1 && <rect x={g.px(0)} y={g.py(3)} width={4 * 32} height={3 * 32} fill={`${C.curve}44`} />}
                    <rect x={g.px(0)} y={g.py(3)} width={4 * 32} height={3 * 32} fill="none" stroke={C.secant} strokeWidth={3} />
                    <text x={g.px(2)} y={g.py(3) - 10} textAnchor="middle" fontSize={14} fill={C.ink}>
                      P = 14{beat >= 1 ? " · A = 12" : ""}
                    </text>
                    {beat >= 2 && (
                      <>
                        <rect x={g.px(6)} y={g.py(1)} width={6 * 32} height={32} fill={`${C.curve}44`} stroke={C.secant} strokeWidth={3} />
                        <text x={g.px(9)} y={g.py(1) - 10} textAnchor="middle" fontSize={14} fill={C.ink}>
                          P = 14 · A = 6
                        </text>
                      </>
                    )}
                  </svg>
                  <p className="nb-caption">Cada cuadrícula es 1 cm.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · base por altura">Rectángulo y cuadrado</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Rectángulo</strong> de base b y altura a:
                    </p>
                    <Formula tex="A = b \cdot a \qquad P = 2b + 2a" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Cuadrado</strong> de lado l:
                    </p>
                    <Formula tex="A = l^2 \qquad P = 4l" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectángulo y cuadrado con sus medidas">
                    <rect x={30} y={110} width={220} height={130} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2.4} />
                    <text x={140} y={262} textAnchor="middle" fontSize={16} fill={C.ink}>
                      b
                    </text>
                    <text x={18} y={180} textAnchor="middle" fontSize={16} fill={C.ink}>
                      a
                    </text>
                    {beat >= 1 && (
                      <>
                        <rect x={300} y={110} width={130} height={130} fill={`${C.secant}22`} stroke={C.secant} strokeWidth={2.4} />
                        <text x={365} y={262} textAnchor="middle" fontSize={16} fill={C.ink}>
                          l
                        </text>
                        <text x={444} y={180} textAnchor="middle" fontSize={16} fill={C.ink}>
                          l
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
              <PageHeading eyebrow="Explicar · cortar y pegar">Paralelogramo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La <strong>altura</strong> a es la distancia entre la base y el lado paralelo, medida en perpendicular.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se corta el triángulo de la izquierda…</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>…y se pega a la derecha: queda un rectángulo de base b y altura a.</p>
                    <Formula tex="A = b \cdot a" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Paralelogramo transformado en rectángulo">
                    <path d="M150,240 L330,240 L390,100 L150,100 Z" fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2.4} />
                    <path
                      d="M90,240 L150,240 L150,100 Z"
                      fill={beat >= 1 ? `${C.secant}55` : `${C.curve}22`}
                      stroke={beat >= 1 ? C.secant : C.curve}
                      strokeWidth={2.4}
                      opacity={beat >= 2 ? 0.25 : 1}
                    />
                    <g style={move(beat >= 2, "translateX(240px)")}>
                      <path d="M90,240 L150,240 L150,100 Z" fill={`${C.secant}55`} stroke={C.secant} strokeWidth={2.4} />
                    </g>
                    <line x1={150} x2={150} y1={100} y2={240} stroke={C.ink} strokeWidth={2} strokeDasharray="6 4" />
                    <text x={160} y={175} fontSize={16} fill={C.ink}>
                      a
                    </text>
                    <text x={beat >= 2 ? 270 : 210} y={264} textAnchor="middle" fontSize={16} fill={C.ink}>
                      b
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar · las diagonales">Rombo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Las <strong>diagonales</strong> de un rombo, D y d, se cortan en perpendicular por la mitad.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Forman un rectángulo de D por d. El rombo ocupa la mitad: cada triángulo de fuera es igual a uno de dentro.</p>
                    <Formula tex="A = \dfrac{D \cdot d}{2}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rombo dentro del rectángulo de sus diagonales">
                    {beat >= 1 && <rect x={90} y={60} width={300} height={200} fill={`${C.muted}22`} stroke={C.muted} strokeWidth={2} strokeDasharray="6 4" />}
                    <path d="M90,160 L240,60 L390,160 L240,260 Z" fill={`${C.curve}44`} stroke={C.curve} strokeWidth={2.4} />
                    <line x1={90} x2={390} y1={160} y2={160} stroke={C.secant} strokeWidth={2.4} />
                    <line x1={240} x2={240} y1={60} y2={260} stroke={C.derivative} strokeWidth={2.4} />
                    <text x={320} y={152} fontSize={16} fill={C.secant}>
                      D
                    </text>
                    <text x={248} y={220} fontSize={16} fill={C.derivative}>
                      d
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 4)
          return (
            <>
              <PageHeading eyebrow="Explicar · dos trapecios">Trapecio</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un <strong>trapecio</strong> tiene dos lados paralelos: la base mayor b y la menor b′. La altura a es la distancia entre ellas.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con otro igual, girado, se forma un paralelogramo de base b + b′. El trapecio es la mitad.</p>
                    <Formula tex="A = \dfrac{(b + b') \cdot a}{2}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Trapecio y su copia girada formando un paralelogramo">
                    <path d="M60,250 L260,250 L220,130 L100,130 Z" fill={`${C.curve}44`} stroke={C.curve} strokeWidth={2.4} />
                    <g style={move(beat >= 1, "rotate(180deg)", "240px 190px")}>
                      <path d="M60,250 L260,250 L220,130 L100,130 Z" fill={`${C.secant}44`} stroke={C.secant} strokeWidth={2.4} />
                    </g>
                    <line x1={100} x2={100} y1={130} y2={250} stroke={C.ink} strokeWidth={2} strokeDasharray="6 4" />
                    <text x={110} y={195} fontSize={16} fill={C.ink}>
                      a
                    </text>
                    <text x={160} y={272} textAnchor="middle" fontSize={16} fill={C.curve}>
                      b
                    </text>
                    <text x={160} y={120} textAnchor="middle" fontSize={16} fill={C.curve}>
                      b′
                    </text>
                    {beat >= 1 && (
                      <>
                        <text x={320} y={272} textAnchor="middle" fontSize={16} fill={C.secant}>
                          b′
                        </text>
                        <text x={320} y={120} textAnchor="middle" fontSize={16} fill={C.secant}>
                          b
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const { w, h } = state;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">La mayor área</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Arrastra la esquina E para conseguir el rectángulo de 16 cm de perímetro que tenga más área.</p>
                <p className="nb-caption">Cada cuadrícula es 1 cm.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: rectángulo de perímetro 16">
                  <GridLines u={U} ox={OX} oy={OY} cols={9} rows={8} />
                  <rect
                    x={px(0)}
                    y={py(h)}
                    width={w * U}
                    height={h * U}
                    fill={`${solved ? C.tangent : C.curve}44`}
                    stroke={solved ? C.tangent : C.secant}
                    strokeWidth={2.6}
                    pointerEvents="none"
                  />
                  <text x={400} y={py(4)} fontSize={14} fill={C.muted}>
                    perímetro:
                  </text>
                  <text x={400} y={py(4) + 20} fontSize={15} fill={C.ink}>
                    {2 * (w + h)} cm
                  </text>
                  <DraggablePoint
                    x={px(w)}
                    y={py(h)}
                    label="E"
                    color={C.point}
                    step={U}
                    onMove={(mx, my) => setState((s) => ({ ...s, w: Math.max(1, Math.min(9, Math.round(unx(mx)))), h: Math.max(1, Math.min(8, Math.round(uny(my)))), checked: false }))}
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
