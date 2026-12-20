"use client";

import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, LinearModel, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow, Axes, ConstraintLine, Dot, Label, LEVEL7, P, Region, X, Y, frame, type Frame } from "./dibujo";
import { L2_BOX, L2_CHALLENGE, L2_CONSTRAINTS, L2_OBJECTIVE, checkL2, feasible, value, type Constraint, type Pt } from "./lp";
import { P02_DOUBTS } from "./tema7-dudas";

/** Planificación de la Producción; Tema 1; 2. Resolución gráfica y precio sombra. */

const r = String.raw;
const F: Frame = frame(L2_BOX.xmax, L2_BOX.ymax);
const [MONTAJE, MAQUINA, MERCADO] = L2_CONSTRAINTS as [Constraint, Constraint, Constraint];
const REGION = feasible(L2_CONSTRAINTS, L2_BOX.xmax, L2_BOX.ymax);
const COLORS = [P.blue, P.green, P.purple];
const NAMES = ["x + y = 8", "2x + y = 12", "y = 6"];

/** Recta de nivel 3x + 2y = z. */
const level = (z: number) => ({ a: L2_OBJECTIVE.cx, b: L2_OBJECTIVE.cy, c: z });

function BaseLines({ upTo = 3, faded = false }: { upTo?: number; faded?: boolean }) {
  return (
    <>
      {L2_CONSTRAINTS.slice(0, upTo).map((k, i) => (
        <ConstraintLine key={i} f={F} k={k} color={COLORS[i]!} label={NAMES[i]} at={i === 2 ? 1 : 0} dx={i === 2 ? -78 : 8} dy={i === 2 ? -8 : 14} opacity={faded ? 0.45 : 1} />
      ))}
    </>
  );
}

/** Flecha del vector del objetivo (por defecto 3, 2) desde un punto de la hoja. */
function Gradient({ from, cx = L2_OBJECTIVE.cx, cy = L2_OBJECTIVE.cy }: { from: Pt; cx?: number; cy?: number }) {
  const x0 = X(F, from.x);
  const y0 = Y(F, from.y);
  const s = 46 / Math.hypot(cx, cy);
  return <Arrow x1={x0} y1={y0} x2={x0 + cx * s} y2={y0 - cy * s} color={P.orange} />;
}

function RegionFigure({ beat }: { beat: number }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Restricciones del modelo dibujadas una a una y la región factible">
      <Axes f={F} />
      <Region f={F} poly={REGION} opacity={beat >= 3 ? 1 : 0} />
      <BaseLines upTo={Math.min(beat + 1, 3)} />
      {beat >= 3 &&
        REGION.map((p, k) => <Dot key={k} f={F} p={p} color={P.ink} r={3.5} />)}
    </svg>
  );
}

function LevelFigure({ beat }: { beat: number }) {
  const z = beat === 0 ? 12 : beat === 1 ? 16 : 20;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectas de nivel de la función objetivo que se desplazan hasta el último vértice">
      <Axes f={F} />
      <Region f={F} poly={REGION} />
      <BaseLines faded />
      {[12, 16, 20].filter((v) => v <= z).map((v) => (
        <ConstraintLine key={v} f={F} k={level(v)} color={P.orange} dashed={v !== z} label={`z = ${v}`} at={0} dx={8} dy={-4} opacity={v === z ? 1 : 0.4} />
      ))}
      <Gradient from={{ x: 1, y: 1.5 }} />
      {beat >= 2 && <Dot f={F} p={{ x: 4, y: 4 }} color={P.red} label="(4; 4)" dx={10} dy={-10} r={5.5} />}
    </svg>
  );
}

function SpecialFigure({ beat }: { beat: number }) {
  if (beat === 0)
    return (
      <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Función objetivo paralela a una restricción: toda una arista es óptima">
        <Axes f={F} />
        <Region f={F} poly={REGION} />
        <BaseLines faded />
        <ConstraintLine f={F} k={{ a: 2, b: 2, c: 16 }} color={P.orange} label="2x + 2y = 16" at={0} dx={10} dy={-4} />
        <line x1={X(F, 2)} y1={Y(F, 6)} x2={X(F, 4)} y2={Y(F, 4)} stroke={P.red} strokeWidth={5} strokeLinecap="round" />
        <Label x={X(F, 4) + 12} y={Y(F, 5.2)} color={P.red}>
          infinitas soluciones
        </Label>
      </svg>
    );
  if (beat === 1) {
    const open = feasible([{ a: -1, b: 1, sense: "<=", c: 2 }, { a: 1, b: 1, sense: ">=", c: 3 }], 9, 9);
    return (
      <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Región abierta en el sentido en que mejora el objetivo: problema no acotado">
        <Axes f={F} />
        <Region f={F} poly={open} />
        <Gradient from={{ x: 5, y: 3 }} />
        <Label x={X(F, 4.6)} y={Y(F, 7.6)} color={P.red}>
          z crece sin límite
        </Label>
      </svg>
    );
  }
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos restricciones que no se solapan: problema infactible">
      <Axes f={F} />
      <ConstraintLine f={F} k={{ a: 1, b: 1, c: 3 }} color={P.blue} label="x + y ≤ 3" at={0} dx={8} dy={-4} />
      <ConstraintLine f={F} k={{ a: 1, b: 1, c: 6 }} color={P.green} label="x + y ≥ 6" at={1} dx={-70} dy={-8} />
      <Label x={X(F, 4.6)} y={Y(F, 7.6)} color={P.red}>
        ningún punto cumple las dos
      </Label>
    </svg>
  );
}

function ShadowFigure({ beat }: { beat: number }) {
  const moved: Constraint = { ...MAQUINA, c: 13 };
  const region2 = feasible([MONTAJE, moved, MERCADO], 9, 9);
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Al subir en una hora la máquina, el vértice óptimo se desplaza y el beneficio sube">
      <Axes f={F} />
      <Region f={F} poly={beat >= 1 ? region2 : REGION} />
      <ConstraintLine f={F} k={MONTAJE} color={P.blue} label="x + y = 8" at={0} dx={8} dy={14} opacity={0.6} />
      <ConstraintLine f={F} k={MERCADO} color={P.purple} label="y = 6" at={1} dx={-48} dy={-8} opacity={0.6} />
      <ConstraintLine f={F} k={MAQUINA} color={P.green} label={beat >= 1 ? undefined : "2x + y = 12"} at={1} dx={8} dy={6} dashed={beat >= 1} />
      {beat >= 1 && <ConstraintLine f={F} k={moved} color={P.green} label="2x + y = 13" at={1} dx={8} dy={6} />}
      <Dot f={F} p={{ x: 4, y: 4 }} color={P.red} label="z = 20" dx={-10} dy={-10} />
      {beat >= 1 && <Dot f={F} p={{ x: 5, y: 3 }} color={P.orange} label="z = 21" dx={10} dy={-6} />}
      {beat >= 2 && (
        <>
          <Dot f={F} p={{ x: 2, y: 6 }} color={P.muted} hollow label="c = 10" dx={-10} dy={-10} />
          <Dot f={F} p={{ x: 8, y: 0 }} color={P.muted} hollow label="c = 16" dx={-10} dy={-12} />
        </>
      )}
    </svg>
  );
}

function ChallengeFigure({ p, solved, onMove }: { p: Pt; solved: boolean; onMove: (p: Pt) => void }) {
  const z = value(L2_CHALLENGE, p);
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Arrastra el punto hasta el vértice que da el máximo de z">
      <Axes f={F} />
      <Region f={F} poly={REGION} />
      <BaseLines faded />
      {z > 0 && <ConstraintLine f={F} k={{ a: L2_CHALLENGE.cx, b: L2_CHALLENGE.cy, c: z }} color={P.orange} dashed label={`z = ${z}`} at={1} dx={-70} dy={-6} />}
      <Gradient from={{ x: 6.4, y: 6.6 }} cx={L2_CHALLENGE.cx} cy={L2_CHALLENGE.cy} />
      <Label x={X(F, 6.4) - 4} y={Y(F, 6.6) + 18} color={P.orange} size={11}>
        mejora
      </Label>
      <DraggablePoint
        x={X(F, p.x)}
        y={Y(F, p.y)}
        label={`Punto (${p.x}; ${p.y})`}
        color={solved ? P.green : P.purple}
        step={Math.min(F.w / F.xmax, F.h / F.ymax)}
        onMove={(sx, sy) => {
          const x = Math.max(0, Math.min(F.xmax, Math.round(((sx - F.ox) / F.w) * F.xmax)));
          const y = Math.max(0, Math.min(F.ymax, Math.round(((F.oy - sy) / F.h) * F.ymax)));
          if (x !== p.x || y !== p.y) onMove({ x, y });
        }}
      />
      <Label x={X(F, p.x) + 12} y={Y(F, p.y) + 18} color={solved ? P.green : P.purple}>
        {`(${p.x}; ${p.y})`}
      </Label>
    </svg>
  );
}

type State = { x: number; y: number; checked: boolean };
const INITIAL: State = { x: 1, y: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= max;
  return ok(s.x, L2_BOX.xmax) && ok(s.y, L2_BOX.ymax) ? { x: s.x!, y: s.y!, checked: s.checked === true } : INITIAL;
};

export default function P02Grafica() {
  const [state, setState] = useNotebookState("pcp7-02", INITIAL, validate);
  const result = state.checked ? checkL2({ x: state.x, y: state.y }) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "La región factible", beats: 4, tutor: { doubts: P02_DOUBTS[0] } },
    { title: "Las rectas de nivel", beats: 3, tutor: { doubts: P02_DOUBTS[1] } },
    { title: "Casos especiales", beats: 3, tutor: { doubts: P02_DOUBTS[2] } },
    { title: "El precio sombra", beats: 3, tutor: { doubts: P02_DOUBTS[3] } },
    { title: "Cómo se calcula: óptimo y precio sombra", tutor: { doubts: P02_DOUBTS[4] } },
    { title: "Reto: el vértice óptimo", done: solved, tutor: { doubts: P02_DOUBTS[5] } },
  ];

  return (
    <Notebook lessonId="pcp7-02" title="Resolución gráfica y precio sombra" level={LEVEL7} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; cada restricción corta el plano">La región factible</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Con dos variables, cada restricción es una recta que parte el plano en dos: un lado la cumple y el otro no. Para saber cuál, se prueba un
                      punto, por ejemplo el origen: <M tex={r`0 + 0 \le 8`} /> se cumple, así que vale el lado del origen.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se dibujan todas las restricciones, una a una, junto con x ≥ 0 e y ≥ 0.</p>
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <p>
                      Lo que queda a la vez en el lado bueno de todas es la <strong>región factible</strong>: un polígono convexo. Sus esquinas son los{" "}
                      <strong>vértices</strong>.
                    </p>
                    <Note tone="blue">Si hay un óptimo, siempre hay un vértice que lo es: basta con mirar las esquinas.</Note>
                  </Reveal>
                </div>
                <div>
                  <RegionFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; dónde está el óptimo">Las rectas de nivel</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Los puntos con el mismo beneficio, <M tex={r`3x + 2y = z`} />, forman una recta. Cambiar z solo la desplaza en paralelo.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      El vector <M tex={r`(3; 2)`} />, los coeficientes del objetivo, dice hacia dónde crece z. Para maximizar se empuja la recta en ese sentido; para
                      minimizar, en el contrario.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      El óptimo es el último punto de la región que toca la recta: el vértice (4; 4), con <M tex={r`z = 3\cdot 4 + 2\cdot 4 = 20`} />.
                    </p>
                    <Note tone="purple">Sus coordenadas se calculan resolviendo el sistema de las dos rectas que se cortan ahí, no leyendo el dibujo.</Note>
                  </Reveal>
                </div>
                <div>
                  <LevelFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuando no hay un único vértice">Casos especiales</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Infinitas soluciones.</strong> Si la recta de nivel es paralela a la de una restricción que limita el óptimo, toda la arista es óptima.
                      Un informe de sensibilidad lo delata con un coste reducido o un precio sombra nulo donde no se esperaba.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>No acotado.</strong> Si la región está abierta hacia donde mejora el objetivo, la recta se puede empujar sin fin: falta una restricción.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>Infactible.</strong> Si ningún punto cumple todas las restricciones a la vez, la región está vacía y no hay solución.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <SpecialFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuánto vale una unidad más de recurso">El precio sombra</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El <strong>precio sombra</strong> de una restricción es cuánto mejora el objetivo si su término de la derecha sube en una unidad.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Con una hora más de máquina, <M tex={r`2x + y \le 13`} />, el vértice pasa a (5; 3) y z a 21: el precio sombra es{" "}
                      <M tex={r`21 - 20 = 1`} />. La restricción del mercado no limita el óptimo (sobra holgura), y su precio sombra es 0.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      El precio vale mientras el óptimo siga en el corte de las mismas dos rectas. Aquí el vértice resbala por <M tex={r`x + y = 8`} /> desde (2; 6)
                      hasta (8; 0): el término de la derecha puede ir de 10 a 16.
                    </p>
                    <Note tone="blue">En un problema de minimizar, «mejorar» es bajar: el precio sombra sale con el signo del cambio de z.</Note>
                  </Reveal>
                </div>
                <div>
                  <ShadowFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 4)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: óptimo y precio sombra</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: un modelo de dos variables. Se piden el óptimo, el precio sombra de una restricción y hasta dónde vale.</p>
                  <p className="nb-caption">Los problemas de examen de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="pcp7-02-calculo"
                  steps={[
                    { tex: r`a_1 x + b_1 y = c_1:\ (0,\ c_1/b_1),\ (c_1/a_1,\ 0)`, reason: "Cada restricción se dibuja con sus cortes con los ejes, y se marca el lado que la cumple." },
                    { tex: r`c_x\,x + c_y\,y = z`, reason: "Se dibuja una recta de nivel y se desplaza en el sentido del vector (c_x, c_y) si se maximiza, o en el contrario si se minimiza." },
                    { tex: r`\begin{cases} a_1 x + b_1 y = c_1 \\ a_2 x + b_2 y = c_2 \end{cases}`, reason: "El último vértice que toca es el óptimo: sus coordenadas salen del sistema de las dos rectas que se cortan en él." },
                    { tex: r`\lambda = z(c_1 + 1) - z(c_1)`, reason: "Precio sombra: se sube una unidad el término de la derecha, se recalcula el vértice y se resta el objetivo." },
                    { tex: r`c_1 \in [\,c_{\min},\ c_{\max}\,]`, reason: "Rango: el precio sigue igual mientras el vértice esté en el corte de las mismas rectas; los extremos son los valores en que llega a otro vértice." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: el vértice óptimo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Con las mismas restricciones, ahora B deja más margen: <M tex={r`\max\ z = x + 2y`} />. Lleva el punto al plan de producción que da más beneficio.
                </p>
                <p className="nb-caption">Arrastra el punto (o muévelo con las flechas); la recta naranja es la de nivel que pasa por él.</p>
                <LinearModel
                  sense="max"
                  objective="x + 2y"
                  constraints={[{ tex: r`x + y \le 8` }, { tex: r`2x + y \le 12` }, { tex: r`y \le 6` }, { tex: r`x,\ y \ge 0` }]}
                />
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <ChallengeFigure p={{ x: state.x, y: state.y }} solved={solved} onMove={(p) => setState({ ...p, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
