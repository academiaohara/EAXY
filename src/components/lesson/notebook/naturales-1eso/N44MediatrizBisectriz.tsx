"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { NotebookFigure } from "./shared";
import { AngleArc, Dot, polar, rad, Ray } from "./geo";

/** Cuadrícula: unidad de 36 px, origen abajo a la izquierda. */
const U = 36,
  OX = 60,
  OY = 290;
const px = (x: number) => OX + x * U;
const py = (y: number) => OY - y * U;
const A = [2, 3] as const,
  B = [8, 3] as const;

type State = { x: number; y: number; checked: boolean };
const INITIAL: State = { x: 3, y: 6, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const snap = (v: unknown, f: number, hi: number) => Math.round(num(v, f, 0, hi) * 2) / 2;
  return { x: snap(s.x, 3, 10), y: snap(s.y, 6, 7), checked: s.checked === true };
};

export const dist = (p: readonly [number, number], q: readonly [number, number]) => Math.hypot(p[0] - q[0], p[1] - q[1]);

/** Reto: P equidistante de A y B y fuera del segmento AB. */
export function checkEquidistant(x: number, y: number) {
  const pa = dist([x, y], A),
    pb = dist([x, y], B);
  if (Math.abs(pa - pb) < 1e-9 && y !== 3)
    return { ok: true, message: `Conseguido: PA = PB ${plainRelation(pa, 2)}. P está en la mediatriz de AB, la recta x = 5.` };
  if (Math.abs(pa - pb) < 1e-9) return { ok: false, message: "P es el punto medio de AB. Busca otro punto que no esté en el segmento." };
  return { ok: false, message: `PA ${plainRelation(pa, 2)} y PB ${plainRelation(pb, 2)}: P está más cerca de ${pa < pb ? "A" : "B"}.` };
}

export default function N44MediatrizBisectriz() {
  const [state, setState] = useNotebookState("n1e-44", INITIAL, validate);
  const result = state.checked ? checkEquidistant(state.x, state.y) : null;

  const pages: NotebookPage[] = [
    {
      title: "Mediatriz de un segmento",
      beats: 3,
      tutor: {
        say: ["La mediatriz es la perpendicular al segmento por su punto medio. Sus puntos están a la misma distancia de los extremos."],
        doubts: [
          {
            id: "equidistar",
            label: "¿Qué es equidistar?",
            message: "Estar a la misma distancia de dos cosas.",
          },
        ],
      },
    },
    {
      title: "Trazarla con regla y compás",
      beats: 3,
      tutor: {
        say: ["Con la misma abertura, mayor que la mitad del segmento, se trazan arcos desde A y desde B. Se unen los dos cortes."],
        doubts: [
          {
            id: "corta",
            label: "¿Y si los arcos no se cortan?",
            message: "La abertura es demasiado pequeña: tiene que ser mayor que la mitad de AB.",
          },
        ],
      },
    },
    {
      title: "Bisectriz de un ángulo",
      beats: 3,
      tutor: {
        say: ["La bisectriz parte un ángulo en dos iguales. Sus puntos están a la misma distancia de los dos lados."],
        doubts: [
          {
            id: "distancia",
            label: "¿Cómo se mide la distancia a un lado?",
            message: "En perpendicular: el camino más corto hasta la recta.",
          },
        ],
      },
    },
    {
      title: "Reto: un punto que equidiste",
      done: result?.ok === true,
      tutor: {
        say: ["Mueve P hasta un punto que esté a la misma distancia de A que de B, y que no esté en el segmento."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Todos esos puntos están en la mediatriz: la perpendicular por el punto medio de AB.",
          },
        ],
      },
    },
  ];

  const grid = (
    <g>
      {Array.from({ length: 11 }, (_, k) => (
        <line key={`v${k}`} x1={px(k)} x2={px(k)} y1={py(0)} y2={py(7)} stroke="#bed0e3" strokeOpacity={0.6} />
      ))}
      {Array.from({ length: 8 }, (_, k) => (
        <line key={`h${k}`} x1={px(0)} x2={px(10)} y1={py(k)} y2={py(k)} stroke="#bed0e3" strokeOpacity={0.6} />
      ))}
    </g>
  );

  return (
    <Notebook
      lessonId="n1e-44"
      title="Mediatriz y bisectriz"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · perpendicular por el punto medio">Mediatriz de un segmento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El segmento AB y su punto medio M.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      La <strong>mediatriz</strong> es la perpendicular a AB por M.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Cualquier punto P de la mediatriz está a la misma distancia de A que de B: PA = PB.</p>
                    <Note tone="green">Y al revés: si PA = PB, P está en la mediatriz.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Segmento AB y su mediatriz">
                    {grid}
                    <line x1={px(2)} x2={px(8)} y1={py(3)} y2={py(3)} stroke={C.curve} strokeWidth={3} />
                    <Dot x={px(2)} y={py(3)} name="A" dx={-18} dy={-8} />
                    <Dot x={px(8)} y={py(3)} name="B" dx={8} dy={-8} />
                    <Dot x={px(5)} y={py(3)} name="M" color={C.secant} dx={8} dy={20} />
                    {beat >= 1 && <line x1={px(5)} x2={px(5)} y1={py(0)} y2={py(7)} stroke={C.secant} strokeWidth={2.4} />}
                    {beat >= 2 && (
                      <>
                        <line x1={px(5)} y1={py(6)} x2={px(2)} y2={py(3)} stroke={C.tangent} strokeDasharray="5 4" />
                        <line x1={px(5)} y1={py(6)} x2={px(8)} y2={py(3)} stroke={C.tangent} strokeDasharray="5 4" />
                        <Dot x={px(5)} y={py(6)} name="P" color={C.tangent} />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const r = 4 * U;
          const h = Math.round(Math.sqrt(r * r - (3 * U) ** 2) * 100) / 100;
          return (
            <>
              <PageHeading eyebrow="Explicar · construcción">Trazarla con regla y compás</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se abre el compás más de la mitad de AB y se traza un arco desde A.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con la misma abertura, otro arco desde B. Los arcos se cortan en dos puntos.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>La recta que une esos dos cortes es la mediatriz.</p>
                  </Reveal>
                  <NotebookFigure src="/lesson/notebook/compas-mediatriz.png" alt="Compás escolar y regla para trazar la mediatriz" />
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Construcción de la mediatriz con compás">
                    <line x1={px(2)} x2={px(8)} y1={py(3)} y2={py(3)} stroke={C.curve} strokeWidth={3} />
                    <Dot x={px(2)} y={py(3)} name="A" dx={-18} dy={-8} />
                    <Dot x={px(8)} y={py(3)} name="B" dx={8} dy={-8} />
                    <path d={`M${polar(px(2), py(3), r, 60).join(",")} A${r},${r} 0 0 1 ${polar(px(2), py(3), r, -60).join(",")}`} fill="none" stroke={C.point} strokeWidth={1.6} />
                    {beat >= 1 && (
                      <path d={`M${polar(px(8), py(3), r, 120).join(",")} A${r},${r} 0 0 0 ${polar(px(8), py(3), r, 240).join(",")}`} fill="none" stroke={C.point} strokeWidth={1.6} />
                    )}
                    {beat >= 2 && (
                      <>
                        <line x1={px(5)} x2={px(5)} y1={Math.round((py(3) - h - 30) * 100) / 100} y2={Math.round((py(3) + h + 30) * 100) / 100} stroke={C.secant} strokeWidth={2.4} />
                        <Dot x={px(5)} y={Math.round((py(3) - h) * 100) / 100} color={C.secant} />
                        <Dot x={px(5)} y={Math.round((py(3) + h) * 100) / 100} color={C.secant} />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const vx = 90,
            vy = 260,
            open = 70;
          const [pxx, pyy] = polar(vx, vy, 230, open / 2);
          const [f1x, f1y] = [pxx, vy];
          const [f2x, f2y] = polar(vx, vy, 230 * Math.cos(rad(open / 2)), open);
          return (
            <>
              <PageHeading eyebrow="Explicar · partir un ángulo">Bisectriz de un ángulo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un ángulo de 70°.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      La <strong>bisectriz</strong> es la semirrecta que lo parte en dos ángulos iguales de 35°.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Un punto de la bisectriz está a la misma distancia de los dos lados (medida en perpendicular).</p>
                    <Note tone="green">Con compás: arco desde el vértice; arcos iguales desde los dos cortes; se une el vértice con el cruce.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ángulo de 70 grados y su bisectriz">
                    <Ray x={vx} y={vy} deg={0} len={340} />
                    <Ray x={vx} y={vy} deg={open} len={240} />
                    {beat < 1 && <AngleArc x={vx} y={vy} from={0} to={open} r={50} label="70°" />}
                    {beat >= 1 && (
                      <>
                        <Ray x={vx} y={vy} deg={open / 2} len={300} color={C.secant} />
                        <AngleArc x={vx} y={vy} from={0} to={open / 2} r={60} color={C.curve} label="35°" />
                        <AngleArc x={vx} y={vy} from={open / 2} to={open} r={44} color={C.point} label="35°" />
                      </>
                    )}
                    {beat >= 2 && (
                      <>
                        <line x1={pxx} y1={pyy} x2={f1x} y2={f1y} stroke={C.tangent} strokeDasharray="5 4" strokeWidth={2} />
                        <line x1={pxx} y1={pyy} x2={f2x} y2={f2y} stroke={C.tangent} strokeDasharray="5 4" strokeWidth={2} />
                        <Dot x={pxx} y={pyy} name="P" color={C.tangent} />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const { x, y } = state;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Un punto que equidiste</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Mueve P hasta un punto que esté a la misma distancia de A que de B y que no esté en el segmento AB.</p>
                <p className="nb-caption">P se mueve de media cuadrícula en media cuadrícula.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: punto equidistante de A y B">
                  {grid}
                  <line x1={px(2)} x2={px(8)} y1={py(3)} y2={py(3)} stroke={C.curve} strokeWidth={3} />
                  <line x1={px(x)} y1={py(y)} x2={px(A[0])} y2={py(A[1])} stroke={C.secant} strokeDasharray="5 4" strokeWidth={2} />
                  <line x1={px(x)} y1={py(y)} x2={px(B[0])} y2={py(B[1])} stroke={C.point} strokeDasharray="5 4" strokeWidth={2} />
                  {solved && <line x1={px(5)} x2={px(5)} y1={py(0)} y2={py(7)} stroke={C.tangent} strokeWidth={2} />}
                  <Dot x={px(2)} y={py(3)} name="A" color={C.secant} dx={-18} dy={-8} />
                  <Dot x={px(8)} y={py(3)} name="B" color={C.point} dx={8} dy={-8} />
                  <text x={px(x) + 12} y={py(y) - 10} fontSize={15} fontWeight={600} fill={solved ? C.tangent : C.ink}>
                    P
                  </text>
                  <DraggablePoint
                    x={px(x)}
                    y={py(y)}
                    label="P"
                    color={solved ? C.tangent : C.ink}
                    step={U / 2}
                    onMove={(mx, my) => {
                      const nx = Math.round(((mx - OX) / U) * 2) / 2;
                      const ny = Math.round(((OY - my) / U) * 2) / 2;
                      setState((s) => ({ ...s, x: Math.max(0, Math.min(10, nx)), y: Math.max(0, Math.min(7, ny)), checked: false }));
                    }}
                  />
                </svg>
                <p className="nb-caption">Naranja: PA. Morado: PB.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

