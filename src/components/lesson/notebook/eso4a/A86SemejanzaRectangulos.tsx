"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { GeoBoard, Label, Poly, Pt, Seg } from "./semejanza-dibujo";
import { checkVaraSombra } from "./semejanza";

export { checkVaraSombra };

type P = [number, number];
type State = { x: number; checked: boolean };
const INITIAL: State = { x: 6, checked: false };
const half = (v: number) => Math.round(v * 2) / 2;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: half(num(s.x, INITIAL.x, 1, 11.5)), checked: s.checked === true };
};

const r2 = (v: number) => Math.round(v * 100) / 100;
/** Ángulo recto marcado en `p`, entre las direcciones de `a` y `b` (en casillas). */
function RightMark({ b, p, a, c, color = C.tangent }: { b: Parameters<typeof Seg>[0]["b"]; p: P; a: P; c: P; color?: string }) {
  const u = (q: P): P => {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]);
    return [((q[0] - p[0]) / l) * 0.5, ((q[1] - p[1]) / l) * 0.5];
  };
  const [ux, uy] = u(a);
  const [vx, vy] = u(c);
  const pts: P[] = [
    [p[0] + ux, p[1] + uy],
    [p[0] + ux + vx, p[1] + uy + vy],
    [p[0] + vx, p[1] + vy],
  ];
  return (
    <polyline
      points={pts.map(([x, y]) => `${b.px(x)},${b.py(y)}`).join(" ")}
      fill="none"
      stroke={color}
      strokeWidth={1.6}
      pointerEvents="none"
    />
  );
}

export default function A86SemejanzaRectangulos() {
  const [state, setState] = useNotebookState("n4a-86", INITIAL, validate);
  const result = state.checked ? checkVaraSombra(state.x) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Un ángulo agudo basta",
      beats: 3,
      tutor: {
        say: ["Dos triángulos rectángulos ya tienen un ángulo igual, el recto. Con un ángulo agudo igual, son semejantes."],
        doubts: [{ id: "complementarios", label: "¿Y si los ángulos son 28° y 62°?", message: "28° + 62° = 90°: en un rectángulo con 28°, el otro agudo es 62°. Tienen los mismos ángulos." }],
      },
    },
    {
      title: "La altura sobre la hipotenusa",
      beats: 3,
      tutor: {
        say: ["La altura sobre la hipotenusa parte el triángulo en dos triángulos semejantes al grande."],
        doubts: [{ id: "area", label: "¿De dónde sale h = a · b / c?", message: "El área se puede calcular de dos formas: a · b / 2 o c · h / 2. Igualándolas, h = a · b / c." }],
      },
    },
    {
      title: "Medir alturas con sombras",
      beats: 3,
      tutor: {
        say: ["Los rayos del sol llegan paralelos: en el mismo instante, altura y sombra son proporcionales."],
        doubts: [{ id: "instante", label: "¿Por qué en el mismo instante?", message: "Porque a otra hora el sol está más alto o más bajo y cambia la razón entre altura y sombra." }],
      },
    },
    {
      title: "Reto: la vara de Tales",
      done: solved,
      tutor: {
        say: ["Coloca la vara de 1,5 m de forma que la punta de su sombra coincida con la del edificio."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El rayo de sol tiene que rozar la punta de la vara. 9/12 = 1,5/s: ¿cuánto mide la sombra s de la vara?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-86" title="Triángulos rectángulos y sombras" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const t1: [P, P, P] = [[1, 2], [6, 2], [6, r2(2 + 5 * Math.tan((28 * Math.PI) / 180))]];
          const t2: [P, P, P] = [[9, 2], [19, 2], [19, r2(2 + 10 * Math.tan((28 * Math.PI) / 180))]];
          return (
            <>
              <PageHeading eyebrow="Explicar · triángulos rectángulos">Un ángulo agudo basta</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Dos triángulos <strong>rectángulos</strong> son semejantes si tienen <strong>un ángulo agudo igual</strong>.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <p>El ángulo recto ya lo comparten. Con un ángulo de 28° en cada uno, tienen dos ángulos iguales.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="180^\circ - 90^\circ - 28^\circ = 62^\circ" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Un triángulo rectángulo con 28° y otro con 62° también son semejantes: los dos tienen 90°, 28° y 62°.</Note>
                  </Reveal>
                </div>
                <div>
                  <GeoBoard label="Dos triángulos rectángulos con un ángulo de 28°">
                    {(b) => (
                      <>
                        {[t1, t2].map((t, i) => (
                          <g key={i}>
                            <Poly b={b} pts={t} color={i ? C.point : C.curve} />
                            <RightMark b={b} p={t[1]} a={t[0]} c={t[2]} />
                            <Label b={b} at={t[0]} dx={34} dy={-5} anchor="start" text="28°" color={C.secant} size={13} bold />
                            {beat >= 1 && <Label b={b} at={t[2]} dx={-10} dy={20} anchor="end" text="62°" color={i ? C.point : C.curve} size={13} bold />}
                          </g>
                        ))}
                      </>
                    )}
                  </GeoBoard>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          // Catetos 3 y 4 dibujados al doble: A(1,2), B(9,2), C(1,8). La altura cae en H.
          const A: P = [1, 2];
          const B: P = [9, 2];
          const Cc: P = [1, 8];
          const t = 36 / 100; // CH / CB: CH = b² / c = 9/5 de 5
          const H: P = [r2(Cc[0] + (B[0] - Cc[0]) * t), r2(Cc[1] + (B[1] - Cc[1]) * t)];
          return (
            <>
              <PageHeading eyebrow="Explicar · altura sobre la hipotenusa">La altura sobre la hipotenusa</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Triángulo rectángulo de catetos 3 y 4 e hipotenusa 5.</p>
                  <Reveal at={0} beat={beat}>
                    <p>La altura h sobre la hipotenusa lo parte en dos triángulos rectángulos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada uno comparte un ángulo agudo con el grande: los tres son semejantes.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Igualando las dos formas de calcular el área:</p>
                    <Formula tex="\dfrac{3 \cdot 4}{2} = \dfrac{5 \cdot h}{2} \;\Rightarrow\; h = \dfrac{12}{5} = 2{,}4" />
                  </Reveal>
                </div>
                <div>
                  <GeoBoard label="Triángulo 3, 4, 5 con la altura sobre la hipotenusa">
                    {(b) => (
                      <>
                        <Poly b={b} pts={[A, B, Cc]} color={C.curve} fill={beat < 1} />
                        {beat >= 1 && (
                          <>
                            <Poly b={b} pts={[A, H, Cc]} color={C.point} />
                            <Poly b={b} pts={[A, B, H]} color={C.tangent} />
                          </>
                        )}
                        <RightMark b={b} p={A} a={B} c={Cc} color={C.ink} />
                        {beat >= 0 && <Seg b={b} from={A} to={H} color={C.secant} width={2.4} />}
                        {beat >= 0 && <RightMark b={b} p={H} a={B} c={A} color={C.secant} />}
                        <Label b={b} at={[5, 2]} dy={18} text="4" color={C.curve} />
                        <Label b={b} at={[1, 5]} dx={-8} dy={5} anchor="end" text="3" color={C.curve} />
                        <Label b={b} at={[5, 5]} dx={10} dy={-4} anchor="start" text="5" color={C.curve} />
                        <Label b={b} at={[(A[0] + H[0]) / 2, (A[1] + H[1]) / 2]} dx={10} dy={14} anchor="start" text={beat >= 2 ? "h = 2,4" : "h"} color={C.secant} bold />
                      </>
                    )}
                  </GeoBoard>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          // Vara de 1 m con sombra de 1,5 m y árbol con sombra de 12 m (1 m = 1 casilla, suelo en y = 1).
          return (
            <>
              <PageHeading eyebrow="Explicar · un problema">Medir alturas con sombras</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Una vara de 1 m da una sombra de 1,5 m. En el mismo instante, un árbol da una sombra de 12 m.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Los rayos son paralelos: los dos triángulos rectángulos tienen el mismo ángulo con el suelo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\dfrac{H}{12} = \dfrac{1}{1{,}5}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="H = \dfrac{12}{1{,}5} = 8\ \text{m}" />
                  </Reveal>
                </div>
                <div>
                  <GeoBoard label="Sombras de una vara y de un árbol">
                    {(b) => (
                      <>
                        <Seg b={b} from={[0, 1]} to={[21, 1]} color={C.ink} width={2} />
                        <Seg b={b} from={[2, 1]} to={[2, 2]} color={C.secant} width={4} />
                        <Seg b={b} from={[2, 1]} to={[3.5, 1]} color={C.muted} width={6} />
                        <Seg b={b} from={[2, 2]} to={[3.5, 1]} color={C.derivative} dashed />
                        <Label b={b} at={[2.75, 1]} dy={18} text="1,5" color={C.muted} size={13} />
                        <Label b={b} at={[2, 1.5]} dx={-6} dy={5} anchor="end" text="1" color={C.secant} size={13} />
                        <Sketch
                          src="/lesson/notebook/semejanza-2-4esoa/arbol-sombra.png"
                          x={b.px(7)}
                          y={b.py(5.5)}
                          w={72}
                          h={180}
                          fallback={
                            <>
                              <Seg b={b} from={[7, 1]} to={[7, 9]} color={C.tangent} width={5} />
                              <circle cx={b.px(7)} cy={b.py(9.6)} r={26} fill={`${C.tangent}33`} stroke={C.tangent} pointerEvents="none" />
                            </>
                          }
                        />
                        <Seg b={b} from={[7, 1]} to={[19, 1]} color={C.muted} width={6} />
                        <Label b={b} at={[13, 1]} dy={18} text="12" color={C.muted} size={13} />
                        {beat >= 0 && <Seg b={b} from={[7, 9]} to={[19, 1]} color={C.derivative} dashed />}
                        <Label b={b} at={[7, 5]} dx={-10} anchor="end" text={beat >= 2 ? "H = 8" : "H"} color={C.tangent} bold />
                      </>
                    )}
                  </GeoBoard>
                </div>
              </div>
            </>
          );
        }

        // Edificio de 9 m entre x = 0 y x = 2, con la sombra hasta x = 14. La vara está a `state.x` del edificio.
        const vx = 2 + state.x;
        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">La vara de Tales</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  El edificio da una sombra de 12 m. Arrastra la vara, de <strong>1,5 m</strong>, hasta que la punta de su sombra coincida con la del edificio.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <GeoBoard label="Reto: colocar la vara bajo el rayo de sol" interactive>
                  {(b) => (
                    <>
                      <Seg b={b} from={[0, 1]} to={[21, 1]} color={C.ink} width={2} />
                      <rect x={b.px(0)} y={b.py(10)} width={40} height={180} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2} pointerEvents="none" />
                      <Label b={b} at={[1, 10]} dy={-8} text="9 m" color={C.curve} bold />
                      <Seg b={b} from={[2, 10]} to={[14, 1]} color={C.derivative} dashed width={2} />
                      <Pt b={b} at={[14, 1]} color={C.derivative} />
                      <Label b={b} at={[8, 1]} dy={36} text="sombra del edificio: 12 m" color={C.muted} size={13} />
                      <Seg b={b} from={[vx, 1]} to={[vx, 2.5]} color={ink} width={4} />
                      <Label b={b} at={[vx, 2.5]} dx={8} dy={-6} anchor="start" text="1,5 m" color={ink} size={13} bold />
                      <DraggablePoint
                        x={b.px(vx)}
                        y={b.py(1)}
                        label="Pie de la vara"
                        color={ink}
                        step={10}
                        onMove={(mx) => setState((s) => ({ ...s, x: half(Math.max(1, Math.min(11.5, b.unx(mx) - 2))), checked: false }))}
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
