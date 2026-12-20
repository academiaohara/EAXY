"use client";

import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { Axes, Label, LEVEL7, P, X, Y, frame, type Frame } from "./dibujo";
import { L6_CHALLENGE, L6_POINTS, checkL6, dominates, paretoSet, weakParetoSet, type Pt } from "./lp";
import { P06_DOUBTS } from "./tema7-dudas";

/** Planificación de la Producción; Tema 1; 7. Multiobjetivo y Pareto. */

const r = String.raw;
// Marco algo más estrecho que el de serie para que quepa el rótulo «f₁ (máx)» a la derecha del eje.
const F: Frame = frame(7, 7, { w: 330 });
const PARETO = paretoSet(L6_POINTS, "max", "min");
const WEAK = weakParetoSet(L6_POINTS, "max", "min");
const S = 3; // índice de P4 (4; 4), la alternativa de referencia de la hoja de dominancia

function Points({ color = () => P.ink, labels = true }: { color?: (i: number) => string; labels?: boolean }) {
  return (
    <>
      {L6_POINTS.map((p, i) => (
        <g key={i}>
          <circle cx={X(F, p.x)} cy={Y(F, p.y)} r={6} fill={color(i)} stroke={P.ink} strokeWidth={1} />
          {labels && (
            <Label x={X(F, p.x) + 9} y={Y(F, p.y) - 8} size={12} color={P.muted}>
              {`P${i + 1}`}
            </Label>
          )}
        </g>
      ))}
    </>
  );
}

/** Esquina con su recuadro sombreado desde el punto p hacia (dx, dy) en unidades. */
function Quadrant({ p, dx, dy, color }: { p: Pt; dx: number; dy: number; color: string }) {
  const x1 = X(F, p.x);
  const y1 = Y(F, p.y);
  const x2 = X(F, dx > 0 ? F.xmax : 0);
  const y2 = Y(F, dy > 0 ? F.ymax : 0);
  return <rect x={Math.min(x1, x2)} y={Math.min(y1, y2)} width={Math.abs(x2 - x1)} height={Math.abs(y2 - y1)} fill={color} opacity={0.18} />;
}

function TwoGoalsFigure({ beat }: { beat: number }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Alternativas en el plano de los dos objetivos">
      <Axes f={F} xLabel="f_1 (máx)" yLabel="f_2 (mín)" />
      <Points />
      {beat >= 1 && (
        <>
          <Label x={X(F, 6.2)} y={Y(F, 0.6)} color={P.green} anchor="end">
            ideal: f₁ alta y f₂ baja
          </Label>
          <circle cx={X(F, 7)} cy={Y(F, 0)} r={7} fill="none" stroke={P.green} strokeWidth={2} strokeDasharray="3 3" />
        </>
      )}
    </svg>
  );
}

/** Líneas discontinuas por p que parten el plano en cuatro zonas, como en los enunciados de examen. */
function CrossLines({ p }: { p: Pt }) {
  return (
    <g stroke={P.green} strokeWidth={1.8} strokeDasharray="7 5">
      <line x1={X(F, p.x)} y1={F.oy} x2={X(F, p.x)} y2={F.oy - F.h} />
      <line x1={F.ox} y1={Y(F, p.y)} x2={F.ox + F.w} y2={Y(F, p.y)} />
    </g>
  );
}

/** Flechas que señalan hacia dónde es mejor cada objetivo. */
function BetterArrows() {
  return (
    <g stroke={P.red} strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M ${F.ox + F.w - 56} ${F.oy + 26} h 44 m -7 -5 l 7 5 l -7 5`} />
      <path d={`M ${F.ox - 34} ${F.oy - F.h + 20} v 40 m -5 -7 l 5 7 l 5 -7`} />
    </g>
  );
}

function DominanceFigure({ beat }: { beat: number }) {
  const s = L6_POINTS[S]!;
  const zone = (i: number) => {
    if (i === S) return P.purple;
    const p = L6_POINTS[i]!;
    if (dominates(p, s, "max", "min")) return P.green;
    if (dominates(s, p, "max", "min")) return beat >= 1 ? P.red : "#ffffff";
    return beat >= 1 ? "#d5dbe3" : "#ffffff";
  };
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Zonas que dominan a una alternativa, zonas dominadas por ella y zonas indiferentes">
      <Axes f={F} xLabel="f_1 (máx)" yLabel="f_2 (mín)" />
      <Quadrant p={s} dx={1} dy={-1} color={P.green} />
      {beat >= 1 && <Quadrant p={s} dx={-1} dy={1} color={P.red} />}
      <CrossLines p={s} />
      <BetterArrows />
      <Points color={zone} />
      <Label x={X(F, s.x) + 8} y={Y(F, 0.35)} color={P.green} size={12.5} weight={700}>
        zona que domina a P4
      </Label>
      {beat >= 1 && (
        <>
          <Label x={X(F, 0.15)} y={Y(F, 6.55)} color={P.red} size={12.5} weight={700}>
            zona dominada por P4
          </Label>
          <Label x={X(F, s.x) + 8} y={Y(F, 6.55)} color={P.muted} size={12.5} weight={700}>
            zona indiferente
          </Label>
          <Label x={X(F, 1.6)} y={Y(F, 0.35)} color={P.muted} size={12.5} weight={700}>
            zona indiferente
          </Label>
        </>
      )}
    </svg>
  );
}

/**
 * Frontera de Pareto como escalera: la unión de las esquinas «peores» (menos f₁ y más f₂) de los puntos eficientes es la
 * zona dominada; su borde es la línea frontera. Lo que cae sobre el borde, sin ser eficiente, es débilmente óptimo.
 */
function FrontierFigure({ beat }: { beat: number }) {
  const front = PARETO.map((i) => L6_POINTS[i]!).sort((a, b) => b.x - a.x);
  const stairs: Pt[] = [{ x: front[0]!.x, y: F.ymax }];
  front.forEach((p, k) => {
    stairs.push(p);
    const next = front[k + 1];
    stairs.push({ x: next ? next.x : 0, y: p.y });
  });
  const pts = (list: Pt[]) => list.map((p) => `${X(F, p.x)},${Y(F, p.y)}`).join(" ");
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Frontera de Pareto como escalera, zona dominada y un punto débilmente Pareto-óptimo">
      <Axes f={F} xLabel="f_1 (máx)" yLabel="f_2 (mín)" />
      <polygon points={pts([...stairs, { x: 0, y: F.ymax }])} fill={P.red} opacity={0.12} />
      <polyline points={pts(stairs)} fill="none" stroke={P.green} strokeWidth={2.4} strokeDasharray="7 5" />
      <BetterArrows />
      <Points color={(i) => (PARETO.includes(i) ? P.green : beat >= 1 && WEAK.includes(i) ? P.amber : "#ffffff")} />
      <Label x={X(F, 0.15)} y={Y(F, 3.9)} color={P.red} size={12.5} weight={700}>
        zona dominada
      </Label>
      <Label x={X(F, 3.4)} y={Y(F, 0.45)} color={P.green} size={12.5} weight={700}>
        línea frontera
      </Label>
      {beat >= 1 && (
        <Label x={X(F, 6) - 10} y={Y(F, 6) - 14} color={P.amber} size={12} anchor="end">
          P6 débil: en el borde; P9 igual en f₁ y mejor en f₂
        </Label>
      )}
    </svg>
  );
}

function ChallengeFigure({ marked, onToggle }: { marked: number[]; onToggle: (i: number) => void }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pulsa las alternativas que forman la frontera de Pareto">
      <Axes f={F} xLabel="f_1 (máx)" yLabel="f_2 (mín)" />
      {L6_CHALLENGE.map((p, i) => {
        const on = marked.includes(i);
        return (
          <g
            key={i}
            role="button"
            tabIndex={0}
            aria-pressed={on}
            aria-label={`P${i + 1} (${p.x}; ${p.y})`}
            data-notebook-interactive="true"
            style={{ cursor: "pointer" }}
            onClick={() => onToggle(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onToggle(i);
              }
            }}
          >
            <circle cx={X(F, p.x)} cy={Y(F, p.y)} r={14} fill="transparent" />
            <circle cx={X(F, p.x)} cy={Y(F, p.y)} r={7} fill={on ? P.green : "#ffffff"} stroke={on ? P.green : P.ink} strokeWidth={1.6} />
            <Label x={X(F, p.x) + 10} y={Y(F, p.y) - 9} size={12} color={on ? P.green : P.muted}>
              {`P${i + 1}`}
            </Label>
          </g>
        );
      })}
    </svg>
  );
}

type State = { marked: number[]; checked: boolean };
const INITIAL: State = { marked: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.marked) && s.marked.every((i) => Number.isInteger(i) && i >= 0 && i < L6_CHALLENGE.length)
    ? { marked: [...new Set(s.marked as number[])], checked: s.checked === true }
    : INITIAL;
};

export default function P06Pareto() {
  const [state, setState] = useNotebookState("pcp7-06", INITIAL, validate);
  const result = state.checked ? checkL6(state.marked) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Dos objetivos a la vez", beats: 2, tutor: { doubts: P06_DOUBTS[0] } },
    { title: "Dominancia", beats: 2, tutor: { doubts: P06_DOUBTS[1] } },
    { title: "La frontera de Pareto", beats: 2, tutor: { doubts: P06_DOUBTS[2] } },
    { title: "Cómo se calcula: la frontera", tutor: { doubts: P06_DOUBTS[3] } },
    { title: "Reto: marca la frontera", done: solved, tutor: { doubts: P06_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="pcp7-06" title="Multiobjetivo y Pareto" level={LEVEL7} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; objetivos que tiran en sentidos distintos">Dos objetivos a la vez</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      A veces se quiere a la vez más servicio y menos coste, o más producción y menos stock. Cada plan posible se dibuja como un punto con sus dos
                      valores: <M tex={r`f_1`} /> en horizontal y <M tex={r`f_2`} /> en vertical.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Aquí se maximiza <M tex={r`f_1`} /> y se minimiza <M tex={r`f_2`} />: lo ideal está abajo a la derecha. Ningún punto es el mejor en los dos, así que
                      no hay un único óptimo, sino un conjunto de buenas alternativas.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <TwoGoalsFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuándo una alternativa es mejor que otra">Dominancia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      A <strong>domina</strong> a B si A es igual o mejor que B en los dos objetivos y estrictamente mejor en alguno. Desde P4, los que lo dominan
                      están en la esquina de «más f₁ y menos f₂».
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los de la esquina opuesta están dominados por P4. Los de las otras dos esquinas ni lo dominan ni están dominados: son mejores en un objetivo y peores en el otro.</p>
                    <Note tone="blue">Si cambia el sentido de un objetivo (minimizar en vez de maximizar), las esquinas se reflejan.</Note>
                  </Reveal>
                </div>
                <div>
                  <DominanceFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; las alternativas que no se pueden mejorar">La frontera de Pareto</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Una alternativa es <strong>Pareto-óptima</strong> (o eficiente) si ninguna otra la domina: para mejorar en un objetivo hay que empeorar en el
                      otro. Juntas forman la <strong>frontera eficiente</strong>: sus esquinas «peores» juntas son la zona dominada, y su borde en escalera es la línea frontera.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Es <strong>débilmente Pareto-óptima</strong> si ninguna otra es estrictamente mejor en los dos a la vez. P6 lo es: P9 lo empata en f₁ y lo mejora
                      en f₂, así que lo domina, pero no lo mejora en los dos.
                    </p>
                    <Note tone="purple">Toda Pareto-óptima es débilmente Pareto-óptima; al revés, no.</Note>
                  </Reveal>
                </div>
                <div>
                  <FrontierFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: la frontera</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: unas alternativas con sus dos valores y el sentido de cada objetivo. Se piden las Pareto-óptimas.</p>
                  <p className="nb-caption">Las preguntas de este tipo están en el test del tema.</p>
                </div>
                <WorkedSteps
                  id="pcp7-06-calculo"
                  steps={[
                    { tex: r`\max f_1,\ \min f_2`, reason: "Se fija hacia dónde es «mejor» en cada eje: la esquina ideal." },
                    { tex: r`A \succ B \Leftrightarrow f_1(A) \ge f_1(B),\ f_2(A) \le f_2(B)`, reason: "A domina a B si es igual o mejor en los dos y estrictamente mejor en uno." },
                    { tex: r`\text{esquina ideal desde } B`, reason: "Para cada punto se mira la esquina hacia el ideal: si hay otro punto dentro (o en el borde, mejor en uno), está dominado." },
                    { tex: r`\text{frontera} = \{B : \text{nadie domina a } B\}`, reason: "Los que tienen la esquina vacía forman la frontera de Pareto." },
                    { tex: r`\text{débil: nadie mejor en los dos}`, reason: "Para los débiles solo cuenta el interior de la esquina, sin los bordes." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: marca la frontera</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Se maximiza <M tex={r`f_1`} /> y se minimiza <M tex={r`f_2`} />. Marca las alternativas que son Pareto-óptimas (en sentido estricto).
                </p>
                <p className="nb-caption">Pulsa un punto para marcarlo o desmarcarlo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <ChallengeFigure
                  marked={state.marked}
                  onToggle={(i) =>
                    setState((s) => ({ marked: s.marked.includes(i) ? s.marked.filter((k) => k !== i) : [...s.marked, i].sort((a, b) => a - b), checked: false }))
                  }
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
