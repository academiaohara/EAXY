"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { AngleArc } from "../naturales-1eso/geo";
import { GeoBoard, Label, Poly, Pt } from "./semejanza-dibujo";
import { A2, B2, checkTrianguloSemejante } from "./semejanza";

export { checkTrianguloSemejante };

type P = [number, number];
type State = { cx: number; cy: number; checked: boolean };
const INITIAL: State = { cx: 9, cy: 4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { cx: Math.round(num(s.cx, INITIAL.cx, 0, 19)), cy: Math.round(num(s.cy, INITIAL.cy, 1, 11)), checked: s.checked === true };
};

const r2 = (v: number) => Math.round(v * 100) / 100;
/** Triángulo con la base c horizontal desde `o`, lado a desde el final y b desde el principio, a escala `s`. */
function tri(a: number, b: number, c: number, o: P, s: number): [P, P, P] {
  const x = (c * c + b * b - a * a) / (2 * c);
  const y = Math.sqrt(Math.max(0, b * b - x * x));
  return [o, [r2(o[0] + c * s), o[1]], [r2(o[0] + x * s), r2(o[1] + y * s)]];
}

// En el reto, el tablero empieza en y = 1: se dibuja todo una casilla más arriba.
const up = ([x, y]: P): P => [x, y + 1];

export default function A85SemejanzaTriangulos() {
  const [state, setState] = useNotebookState("n4a-85", INITIAL, validate);
  const result = state.checked ? checkTrianguloSemejante(state.cx, state.cy) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Criterio de los ángulos",
      beats: 3,
      tutor: {
        say: ["Dos triángulos son semejantes si tienen dos ángulos iguales. El tercero también lo es, porque suman 180°."],
        doubts: [{ id: "uno", label: "¿Basta con un ángulo?", message: "No: con un solo ángulo igual, los otros dos pueden repartirse de muchas maneras." }],
      },
    },
    {
      title: "Criterio de los lados",
      beats: 3,
      tutor: {
        say: ["Si los tres lados son proporcionales, los triángulos son semejantes. Se ordenan de menor a mayor antes de dividir."],
        doubts: [{ id: "orden", label: "¿Por qué ordenarlos?", message: "Para comparar cada lado con su correspondiente: el menor con el menor y el mayor con el mayor." }],
      },
    },
    {
      title: "Cuándo no son semejantes",
      beats: 3,
      tutor: {
        say: ["Basta una razón distinta, o un ángulo distinto, para que no sean semejantes."],
        doubts: [{ id: "parecido", label: "¿Y si se parecen mucho?", message: "Parecerse no cuenta: o las razones son exactamente iguales o no son semejantes." }],
      },
    },
    {
      title: "Reto: un triángulo semejante",
      done: solved,
      tutor: {
        say: ["Arrastra C′ para que A′B′C′ sea semejante al triángulo azul, de lados 3, 4 y 5."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "A′B′ mide 8, el doble de 4. ¿Cuánto tienen que medir los otros dos lados?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-85" title="Criterios de semejanza de triángulos" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const [a, b1, c] = tri(Math.sin((58 * Math.PI) / 180), Math.sin((25 * Math.PI) / 180), Math.sin((97 * Math.PI) / 180), [0.5, 2], 8.2);
          const [a2, b2, c2] = tri(Math.sin((58 * Math.PI) / 180), Math.sin((25 * Math.PI) / 180), Math.sin((97 * Math.PI) / 180), [9.8, 2], 10.6);
          return (
            <>
              <PageHeading eyebrow="Explicar · dos ángulos iguales">Criterio de los ángulos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Dos triángulos son semejantes si tienen <strong>dos ángulos iguales</strong>.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <p>Los dos triángulos tienen ángulos de 25° y 97°.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El tercero sale de que suman 180°:</p>
                    <Formula tex="180^\circ - 25^\circ - 97^\circ = 58^\circ" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Con los tres ángulos iguales, uno es el otro ampliado: los lados son proporcionales.</Note>
                  </Reveal>
                </div>
                <div>
                  <GeoBoard label="Dos triángulos con los mismos ángulos">
                    {(bd) => (
                      <>
                        <Poly b={bd} pts={[a, b1, c]} color={C.curve} />
                        <Poly b={bd} pts={[a2, b2, c2]} color={C.point} />
                        {[
                          [a, b1, c, C.curve],
                          [a2, b2, c2, C.point],
                        ].map(([p, q, r, col], i) => {
                          const P1 = p as P,
                            Q = q as P,
                            R = r as P;
                          const px = (v: P) => [bd.px(v[0]), bd.py(v[1])] as const;
                          const [ax, ay] = px(P1);
                          const [qx, qy] = px(Q);
                          const [rx, ry] = px(R);
                          const scr = (x1: number, y1: number, x2: number, y2: number) => (Math.atan2(-(y2 - y1), x2 - x1) * 180) / Math.PI;
                          return (
                            <g key={i}>
                              {/* En la base: 58° a la izquierda y 25° a la derecha; arriba, 97°. */}
                              {beat >= 1 && <AngleArc x={ax} y={ay} from={scr(ax, ay, qx, qy)} to={scr(ax, ay, rx, ry)} r={22} color={col as string} />}
                              <AngleArc x={qx} y={qy} from={scr(qx, qy, rx, ry)} to={scr(qx, qy, ax, ay)} r={22} color={C.secant} />
                              <AngleArc x={rx} y={ry} from={scr(rx, ry, ax, ay)} to={scr(rx, ry, qx, qy)} r={16} color={C.tangent} />
                              {beat >= 1 && (
                                <text x={ax + 30} y={ay - 6} fontSize={12} fill={col as string} pointerEvents="none">
                                  58°
                                </text>
                              )}
                              <text x={qx - 30} y={qy - 6} fontSize={12} fill={C.secant} textAnchor="end" pointerEvents="none">
                                25°
                              </text>
                              <text x={rx} y={ry - 10} fontSize={12} fill={C.tangent} textAnchor="middle" pointerEvents="none">
                                97°
                              </text>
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
        }

        if (page === 1) {
          const small = tri(10, 12, 18, [1, 2], 0.42);
          const big = tri(25, 30, 45, [9, 2], 0.25);
          return (
            <>
              <PageHeading eyebrow="Explicar · tres lados proporcionales">Criterio de los lados</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Dos triángulos son semejantes si sus <strong>tres lados son proporcionales</strong>.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Lados 10, 18, 12 y 25, 45, 30. Primero se ordenan de menor a mayor:</p>
                    <Formula tex="10,\ 12,\ 18 \qquad 25,\ 30,\ 45" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\dfrac{25}{10} = \dfrac{30}{12} = \dfrac{45}{18} = 2{,}5" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Las tres razones coinciden: son semejantes con razón k = 2,5.</Note>
                  </Reveal>
                </div>
                <div>
                  <GeoBoard label="Triángulos de lados 10, 12, 18 y 25, 30, 45 (no a escala real)">
                    {(bd) => (
                      <>
                        <Poly b={bd} pts={small} color={C.curve} />
                        <Poly b={bd} pts={big} color={C.point} />
                        <Label b={bd} at={[(small[0][0] + small[1][0]) / 2, 2]} dy={18} text="18" color={C.curve} />
                        <Label b={bd} at={[(small[0][0] + small[2][0]) / 2, (small[0][1] + small[2][1]) / 2]} dx={-8} anchor="end" text="12" color={C.curve} />
                        <Label b={bd} at={[(small[1][0] + small[2][0]) / 2, (small[1][1] + small[2][1]) / 2]} dx={8} anchor="start" text="10" color={C.curve} />
                        <Label b={bd} at={[(big[0][0] + big[1][0]) / 2, 2]} dy={18} text="45" color={C.point} />
                        <Label b={bd} at={[(big[0][0] + big[2][0]) / 2, (big[0][1] + big[2][1]) / 2]} dx={-8} anchor="end" text="30" color={C.point} />
                        <Label b={bd} at={[(big[1][0] + big[2][0]) / 2, (big[1][1] + big[2][1]) / 2]} dx={8} anchor="start" text="25" color={C.point} />
                        {beat >= 1 && <Label b={bd} at={[13, 10]} text="× 2,5" color={C.tangent} size={20} bold />}
                      </>
                    )}
                  </GeoBoard>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const s1 = tri(20, 30, 40, [1, 2], 0.18);
          const s2 = tri(40, 50, 60, [10, 2], 0.18);
          return (
            <>
              <PageHeading eyebrow="Explicar · contraejemplos">Cuándo no son semejantes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Lados 20, 30, 40 y 40, 50, 60:</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\dfrac{40}{20} = 2 \qquad \dfrac{50}{30} \approx 1{,}67 \qquad \dfrac{60}{40} = 1{,}5" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">Las razones son distintas: no son semejantes.</Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con ángulos: uno con 58° y 97° tiene el tercero de 25°. Otro con 58° y 35° no puede ser semejante a él, porque ninguno de sus ángulos es 97°.</p>
                  </Reveal>
                </div>
                <div>
                  <GeoBoard label="Triángulos de lados 20, 30, 40 y 40, 50, 60">
                    {(bd) => (
                      <>
                        <Poly b={bd} pts={s1} color={C.curve} />
                        <Poly b={bd} pts={s2} color={INK.red} />
                        <Label b={bd} at={[(s1[0][0] + s1[1][0]) / 2, 2]} dy={18} text="40" color={C.curve} />
                        <Label b={bd} at={[(s2[0][0] + s2[1][0]) / 2, 2]} dy={18} text="60" color={INK.red} />
                        <Label b={bd} at={[(s1[0][0] + s1[2][0]) / 2, (s1[0][1] + s1[2][1]) / 2]} dx={-8} anchor="end" text="30" color={C.curve} />
                        <Label b={bd} at={[(s2[0][0] + s2[2][0]) / 2, (s2[0][1] + s2[2][1]) / 2]} dx={-8} anchor="end" text="50" color={INK.red} />
                        <Label b={bd} at={[(s1[1][0] + s1[2][0]) / 2, (s1[1][1] + s1[2][1]) / 2]} dx={8} anchor="start" text="20" color={C.curve} />
                        <Label b={bd} at={[(s2[1][0] + s2[2][0]) / 2, (s2[1][1] + s2[2][1]) / 2]} dx={8} anchor="start" text="40" color={INK.red} />
                      </>
                    )}
                  </GeoBoard>
                </div>
              </div>
            </>
          );
        }

        const Cp: P = [state.cx, state.cy];
        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Un triángulo semejante</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  El triángulo azul tiene lados 3, 4 y 5. Arrastra C′ para que A′B′C′ sea <strong>semejante</strong> a él.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <GeoBoard label="Reto: construir un triángulo semejante al de lados 3, 4 y 5" interactive>
                  {(bd) => (
                    <>
                      <Poly b={bd} pts={[up([0, 0]), up([4, 0]), up([0, 3])]} color={C.curve} />
                      <Label b={bd} at={up([2, 0])} dy={18} text="4" color={C.curve} />
                      <Label b={bd} at={up([0, 1.5])} dx={-8} dy={5} anchor="end" text="3" color={C.curve} />
                      <Label b={bd} at={up([2, 1.5])} dx={8} anchor="start" text="5" color={C.curve} />
                      <Poly b={bd} pts={[up(A2), up(B2), up(Cp)]} color={ink} />
                      <Pt b={bd} at={up(A2)} name="A′" dx={-4} dy={20} />
                      <Pt b={bd} at={up(B2)} name="B′" dx={6} dy={16} />
                      <Label b={bd} at={up([9, 0])} dy={18} text="8" color={ink} />
                      <Label b={bd} at={up(Cp)} dx={12} dy={-8} anchor="start" text="C′" color={ink} bold />
                      <DraggablePoint
                        x={bd.px(Cp[0])}
                        y={bd.py(Cp[1] + 1)}
                        label="Vértice C′"
                        color={ink}
                        step={20}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            cx: Math.max(0, Math.min(19, Math.round(bd.unx(mx)))),
                            cy: Math.max(1, Math.min(11, Math.round(bd.uny(my) - 1))),
                            checked: false,
                          }))
                        }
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
