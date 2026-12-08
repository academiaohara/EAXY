"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { GeoBoard, Label, Poly, Pt, Seg } from "./semejanza-dibujo";
import { checkTalesDE } from "./semejanza";

export { checkTalesDE };

type P = [number, number];
type State = { ad: number; checked: boolean };
const INITIAL: State = { ad: 4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { ad: Math.round(num(s.ad, INITIAL.ad, 1, 11)), checked: s.checked === true };
};

const r2 = (v: number) => Math.round(v * 100) / 100;
const lerp = (p: P, q: P, t: number): P => [r2(p[0] + (q[0] - p[0]) * t), r2(p[1] + (q[1] - p[1]) * t)];
const mid = (p: P, q: P): P => lerp(p, q, 0.5);

// Hoja 1: r y s salen de O; las paralelas cortan r a 2, 8 y 17 de O y s a 4/3, 16/3 y 34/3.
const O: P = [1, 1];
const U: P = [Math.cos((40 * Math.PI) / 180), Math.sin((40 * Math.PI) / 180)];
const onR = (d: number): P => [O[0] + d, O[1]];
const onS = (d: number): P => [r2(O[0] + d * U[0]), r2(O[1] + d * U[1])];
const RS = [
  [onR(2), onS(4 / 3)],
  [onR(8), onS(16 / 3)],
  [onR(17), onS(34 / 3)],
] as const;
const extend = (p: P, q: P, t0: number, t1: number) => [lerp(p, q, t0), lerp(p, q, t1)] as const;

// Hojas 2 y reto: triángulo de lados AB = 12, AC = 15 y BC = 18 (tablero de 12 px).
const TA: P = [2, 2];
const TB: P = [14, 2];
const TC: P = [r2(2 + 45 / 24), r2(2 + Math.sqrt(225 - (45 / 24) ** 2))];

export default function A84SemejanzaTales() {
  const [state, setState] = useNotebookState("n4a-84", INITIAL, validate);
  const result = state.checked ? checkTalesDE(state.ad) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Paralelas que cortan a dos rectas",
      beats: 3,
      tutor: {
        say: ["Si tres paralelas cortan a dos rectas, los segmentos de una son proporcionales a los de la otra."],
        doubts: [{ id: "orden", label: "¿Importa cuál pongo arriba?", message: "No, siempre que pongas lo mismo en las dos razones: AB/A′B′ = BC/B′C′ o A′B′/AB = B′C′/BC." }],
      },
    },
    {
      title: "Triángulos en posición de Tales",
      beats: 3,
      tutor: {
        say: ["Una paralela a un lado corta un triángulo pequeño semejante al grande: comparten el ángulo A."],
        doubts: [{ id: "lado", label: "¿Qué lado va con cuál?", message: "AD con AB, AE con AC y DE con BC: los que están en la misma posición." }],
      },
    },
    {
      title: "Partir un segmento en partes iguales",
      beats: 3,
      tutor: {
        say: ["Con regla y escuadra se parte cualquier segmento en partes iguales, sin medirlo: es Tales."],
        doubts: [{ id: "por-que", label: "¿Por qué salen iguales?", message: "Las marcas del rayo son iguales y las paralelas trasladan esa igualdad al segmento." }],
      },
    },
    {
      title: "Reto: un lado de 12",
      done: solved,
      tutor: {
        say: ["Arrastra D por el lado AB. DE se mueve paralelo a BC. Deja DE en 12."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "AD/AB = DE/BC: AD/12 = 12/18." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-84" title="Teorema de Tales" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const [[A, A2], [B, B2], [Cc, C2]] = RS;
          return (
            <>
              <PageHeading eyebrow="Explicar · teorema de Tales">Paralelas que cortan a dos rectas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Si tres rectas <strong>paralelas</strong> cortan a dos rectas r y s, los segmentos que determinan son <strong>proporcionales</strong>.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\dfrac{AB}{A'B'} = \dfrac{BC}{B'C'}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con AB = 6, A′B′ = 4 y BC = 9:</p>
                    <Formula tex="\dfrac{6}{4} = \dfrac{9}{x}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="x = \dfrac{4 \cdot 9}{6} = 6" />
                  </Reveal>
                </div>
                <div>
                  <GeoBoard label="Dos rectas cortadas por tres paralelas">
                    {(b) => (
                      <>
                        <Seg b={b} from={O} to={onR(19.5)} color={C.ink} width={1.8} />
                        <Seg b={b} from={O} to={onS(14.5)} color={C.ink} width={1.8} />
                        <Label b={b} at={onR(19.5)} dx={2} dy={18} text="r" color={C.ink} bold />
                        <Label b={b} at={onS(14.5)} dx={-10} text="s" color={C.ink} bold />
                        {RS.map(([p, q], i) => {
                          const [e0, e1] = extend(p, q, -0.12, 1.25);
                          return <Seg key={i} b={b} from={e0} to={e1} color={C.muted} dashed />;
                        })}
                        <Seg b={b} from={A} to={B} color={C.curve} width={3.5} />
                        <Seg b={b} from={B} to={Cc} color={C.point} width={3.5} />
                        <Seg b={b} from={A2} to={B2} color={C.curve} width={3.5} />
                        <Seg b={b} from={B2} to={C2} color={C.point} width={3.5} />
                        {[
                          [A, "A"],
                          [B, "B"],
                          [Cc, "C"],
                        ].map(([p, n]) => (
                          <Pt key={n as string} b={b} at={p as P} name={n as string} dx={-4} dy={18} />
                        ))}
                        {[
                          [A2, "A′"],
                          [B2, "B′"],
                          [C2, "C′"],
                        ].map(([p, n]) => (
                          <Pt key={n as string} b={b} at={p as P} name={n as string} dx={-22} dy={-4} />
                        ))}
                        {beat >= 1 && (
                          <>
                            <Label b={b} at={mid(A, B)} dy={18} text="6" color={C.curve} bold />
                            <Label b={b} at={mid(B, Cc)} dy={18} text="9" color={C.point} bold />
                            <Label b={b} at={mid(A2, B2)} dx={10} dy={-2} anchor="start" text="4" color={C.curve} bold />
                            <Label b={b} at={mid(B2, C2)} dx={10} dy={-2} anchor="start" text={beat >= 2 ? "6" : "x"} color={C.point} bold />
                          </>
                        )}
                      </>
                    )}
                  </GeoBoard>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const D = lerp(TA, TB, 8 / 12);
          const E = lerp(TA, TC, 8 / 12);
          return (
            <>
              <PageHeading eyebrow="Explicar · semejanza">Triángulos en posición de Tales</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    En el triángulo ABC (AB = 12, AC = 15, BC = 18) se traza DE paralela a BC con AD = 8.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <p>ADE y ABC comparten el ángulo A y tienen los lados paralelos: son semejantes.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\dfrac{AD}{AB} = \dfrac{AE}{AC} = \dfrac{DE}{BC} = \dfrac{8}{12} = \dfrac{2}{3}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="AE = 15 \cdot \tfrac{2}{3} = 10 \qquad DE = 18 \cdot \tfrac{2}{3} = 12" />
                  </Reveal>
                </div>
                <div>
                  <GeoBoard label="Triángulo ABC con DE paralela a BC" u={12} cols={36} rows={22}>
                    {(b) => (
                      <>
                        <Poly b={b} pts={[TA, TB, TC]} color={C.curve} />
                        {beat >= 0 && <Poly b={b} pts={[TA, D, E]} color={C.point} />}
                        <Pt b={b} at={TA} name="A" dx={-14} dy={14} />
                        <Pt b={b} at={TB} name="B" dx={8} dy={14} />
                        <Pt b={b} at={TC} name="C" dx={8} dy={-4} />
                        <Pt b={b} at={D} name="D" color={C.point} dx={-4} dy={18} />
                        <Pt b={b} at={E} name="E" color={C.point} dx={-18} dy={-2} />
                        <Label b={b} at={mid(TA, TB)} dy={30} text="12" color={C.curve} />
                        <Label b={b} at={mid(TB, TC)} dx={12} anchor="start" text="18" color={C.curve} />
                        <Label b={b} at={mid(TA, TC)} dx={-12} anchor="end" text="15" color={C.curve} />
                        {beat >= 2 && (
                          <>
                            <Label b={b} at={mid(D, E)} dx={10} anchor="start" text="DE = 12" color={C.point} bold />
                            <Label b={b} at={mid(TA, E)} dx={10} dy={14} anchor="start" text="10" color={C.point} bold />
                          </>
                        )}
                      </>
                    )}
                  </GeoBoard>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          // Segmento AB de 15 y un rayo desde A con tres marcas iguales.
          const A: P = [2, 2];
          const B: P = [17, 2];
          const ray = (t: number): P => [r2(2 + t * 2.4), r2(2 + t * 2.4)];
          return (
            <>
              <PageHeading eyebrow="Explicar · una construcción">Partir un segmento en partes iguales</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Para partir AB en tres partes iguales sin medirlo:</p>
                  <Reveal at={0} beat={beat}>
                    <p>Desde A se traza un rayo cualquiera y se marcan tres pasos iguales con el compás.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se une la última marca con B.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Las paralelas por las otras marcas cortan AB en tres partes iguales.</p>
                    <Note tone="green">Es el teorema de Tales: segmentos iguales en el rayo dan segmentos iguales en AB.</Note>
                  </Reveal>
                </div>
                <div>
                  <GeoBoard label="División de un segmento en tres partes iguales">
                    {(b) => (
                      <>
                        <Seg b={b} from={A} to={B} color={C.curve} width={3} />
                        <Pt b={b} at={A} name="A" dx={-14} dy={14} />
                        <Pt b={b} at={B} name="B" dx={6} dy={16} />
                        <Seg b={b} from={A} to={ray(4.4)} color={C.ink} />
                        {[1, 2, 3].map((t) => (
                          <circle key={t} cx={b.px(ray(t)[0])} cy={b.py(ray(t)[1])} r={4} fill={C.point} pointerEvents="none" />
                        ))}
                        {beat >= 1 && <Seg b={b} from={ray(3)} to={B} color={C.point} width={2} />}
                        {beat >= 2 &&
                          [1, 2].map((t) => {
                            const q: P = [2 + t * 5, 2];
                            return (
                              <g key={t}>
                                <Seg b={b} from={ray(t)} to={q} color={C.tangent} width={2} dashed />
                                <circle cx={b.px(q[0])} cy={b.py(q[1])} r={4.5} fill={C.tangent} pointerEvents="none" />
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

        const t = state.ad / 12;
        const D = lerp(TA, TB, t);
        const E = lerp(TA, TC, t);
        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Un lado de 12</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  En el triángulo de lados AB = 12, AC = 15 y BC = 18, arrastra D por AB. DE es siempre paralela a BC. Déjala en <strong>DE = 12</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <GeoBoard label="Reto: situar D para que DE mida 12" u={12} cols={36} rows={22} interactive>
                  {(b) => (
                    <>
                      <Poly b={b} pts={[TA, TB, TC]} color={C.curve} />
                      <Poly b={b} pts={[TA, D, E]} color={ink} />
                      {Array.from({ length: 13 }, (_, k) => (
                        <line key={k} x1={b.px(TA[0] + k)} x2={b.px(TA[0] + k)} y1={b.py(TA[1]) - 4} y2={b.py(TA[1]) + 4} stroke={C.ink} pointerEvents="none" />
                      ))}
                      {[0, 4, 8, 12].map((k) => (
                        <Label key={k} b={b} at={[TA[0] + k, TA[1]]} dy={34} text={String(k)} color={C.muted} size={12} />
                      ))}
                      <Pt b={b} at={TA} name="A" dx={-14} dy={14} />
                      <Pt b={b} at={TB} name="B" dx={8} dy={14} />
                      <Pt b={b} at={TC} name="C" dx={8} dy={-4} />
                      <Pt b={b} at={E} name="E" color={ink} dx={-18} dy={-2} />
                      <Label b={b} at={mid(TB, TC)} dx={12} anchor="start" text="18" color={C.curve} />
                      <Label b={b} at={mid(TA, TC)} dx={-12} anchor="end" text="15" color={C.curve} />
                      <Label b={b} at={D} dy={-10} text="D" color={ink} bold />
                      <DraggablePoint
                        x={b.px(D[0])}
                        y={b.py(D[1])}
                        label="Punto D sobre AB"
                        color={ink}
                        step={12}
                        onMove={(mx) => setState((s) => ({ ...s, ad: Math.max(1, Math.min(11, Math.round(b.unx(mx) - TA[0]))), checked: false }))}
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
