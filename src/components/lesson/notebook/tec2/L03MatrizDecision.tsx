"use client";

import { useState, type KeyboardEvent } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, ForceArrow, TPAL, TecDefs, ToggleChip, q, useTecId } from "../tec1/dibujo-tec";

/** Tecnología 2.º ESO · 01 Proyecto tecnológico · 3. Seleccionar la mejor solución. */

export const BRIDGE_IDEAS = [
  { id: "A", name: "Viga simple", scores: [5, 2, 5] },
  { id: "B", name: "Celosía madera", scores: [4, 5, 3] },
  { id: "C", name: "Arco impreso", scores: [1, 5, 1] },
] as const;

export function weightedScore(scores: readonly number[], weights: readonly number[]) {
  const numSum = scores[0] * weights[0] + scores[1] * weights[1] + scores[2] * weights[2];
  const den = Math.max(1, weights[0] + weights[1] + weights[2]);
  return Math.round((numSum / den) * 100) / 100;
}

export function checkWeights(wCost: number, wRes: number, wTime: number) {
  const sum = wCost + wRes + wTime;
  if (sum !== 10) return { ok: false, message: `La suma de pesos es ${sum} y debe ser exactamente 10 puntos.` };
  if (wRes < 5) return { ok: false, message: "El concurso exige que la resistencia sea prioritaria (peso ≥ 5)." };
  const [sA, sB, sC] = BRIDGE_IDEAS.map((idea) => weightedScore(idea.scores, [wCost, wRes, wTime]));
  if (sB <= sA || sB <= sC || sB < 4) {
    return {
      ok: false,
      message: `Con estos pesos Celosía madera obtiene ${num(sB)} puntos (Viga ${num(sA)}, Arco ${num(sC)}); necesita ganar superando 4,00.`,
    };
  }
  return { ok: true, message: `Conseguido: Celosía madera gana con ${num(sB)} puntos (Viga ${num(sA)}, Arco ${num(sC)}) sumando 10.` };
}

type State = { wCost: number; wRes: number; wTime: number; checked: boolean };
const INITIAL: State = { wCost: 2, wRes: 2, wTime: 4, checked: false };
const inRange = (v: unknown) => typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= 6;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    wCost: inRange(s.wCost) ? (s.wCost as number) : INITIAL.wCost,
    wRes: inRange(s.wRes) ? (s.wRes as number) : INITIAL.wRes,
    wTime: inRange(s.wTime) ? (s.wTime as number) : INITIAL.wTime,
    checked: s.checked === true,
  };
};

function CriteriaFlowScene({ beat }: { beat: number }) {
  const id = useTecId();
  const steps = [
    { n: "1", title: "Criterios", sub: "qué importa evaluar", color: TPAL.blueprint },
    { n: "2", title: "Pesos (0–5)", sub: "importancia de cada uno", color: TPAL.accent },
    { n: "3", title: "Notas (1–5)", sub: "puntuar cada idea", color: TPAL.copperMid },
    { n: "4", title: "Media ponderada", sub: "comparar con números", color: TPAL.ok },
  ] as const;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro pasos para elegir con criterios objetivos">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Matriz de decisión · proceso en 4 pasos" />

      {steps.map((s, k) => {
        if (k >= 2 && beat < 1) return null;
        const y = 42 + k * 64;
        return (
          <g key={s.n}>
            <rect x={34} y={y} width={276} height={50} rx={8} fill="#ffffff" stroke={s.color} strokeWidth={1.4} />
            <circle cx={60} cy={y + 25} r={14} fill={s.color} />
            <text x={60} y={y + 30} textAnchor="middle" fontSize={13} fontWeight={700} fill="#ffffff">
              {s.n}
            </text>
            <text x={86} y={y + 22} fontSize={12.5} fontWeight={700} fill={s.color}>
              {s.title}
            </text>
            <text x={86} y={y + 39} fontSize={10.5} fill={TPAL.muted}>
              {s.sub}
            </text>
            {k > 0 && <ForceArrow x1={172} y1={y - 12} x2={172} y2={y - 1} color={TPAL.muted} width={1.6} />}
          </g>
        );
      })}

      {/* Panel lateral de ejemplo */}
      <rect x={328} y={42} width={124} height={242} rx={8} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.3} />
      <Badge x={390} y={62} text="OBJETIVIDAD" tone="blue" w={98} />
      <text x={390} y={102} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink}>
        No gana la idea
      </text>
      <text x={390} y={118} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink}>
        más llamativa,
      </text>
      <text x={390} y={142} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ok}>
        sino la que
      </text>
      <text x={390} y={158} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ok}>
        mejor cumple
      </text>
      <text x={390} y={174} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ok}>
        los requisitos.
      </text>
      {beat >= 1 && <Badge x={390} y={240} text="suma(p·n) / suma(p)" tone="ok" w={110} />}
    </svg>
  );
}

function CalculationScene({ beat }: { beat: number }) {
  const id = useTecId();
  const rows = [
    ["Requisitos", 4, 4],
    ["Coste", 3, 3],
    ["Construcción", 3, 3],
    ["Seguridad", 4, 4],
    ["Aspecto", 2, 4],
  ] as const;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ejemplo de cálculo de media ponderada para la Idea B">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Cálculo paso a paso · Idea B" />

      <rect x={28} y={36} width={424} height={190} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
      <text x={44} y={56} fontSize={10.5} fontWeight={700} fill={TPAL.muted}>
        CRITERIO
      </text>
      <text x={200} y={56} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.accent}>
        PESO
      </text>
      <text x={274} y={56} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.blueprint}>
        NOTA
      </text>
      <text x={378} y={56} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ok}>
        PESO · NOTA
      </text>
      <line x1={36} x2={444} y1={64} y2={64} stroke={TPAL.panelBorder} />

      {rows.map(([crit, w, n], k) => {
        const y = 86 + k * 28;
        return (
          <g key={crit}>
            <text x={44} y={y} fontSize={11.5} fontWeight={600} fill={TPAL.ink}>
              {crit}
            </text>
            <text x={200} y={y} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.accent}>
              {w}
            </text>
            <text x={274} y={y} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.blueprint}>
              {n}
            </text>
            <text x={378} y={y} textAnchor="middle" fontSize={12} fontWeight={700} fill={beat >= 1 ? TPAL.ok : TPAL.muted}>
              {beat >= 1 ? `${w} · ${n} = ${w * n}` : "—"}
            </text>
          </g>
        );
      })}

      {beat >= 1 && (
        <g>
          <Badge x={144} y={248} text="Suma de pesos = 16" tone="accent" w={154} />
          <Badge x={344} y={248} text="Suma (peso · nota) = 58" tone="blue" w={172} />
        </g>
      )}
      {beat >= 2 && <Badge x={240} y={286} text="Media ponderada = 58 / 16 ≈ 3,63 puntos" tone="ok" w={310} />}
    </svg>
  );
}

const PRESETS = [
  { key: "coste", label: "Priorizar coste", weights: [6, 2, 2] as const, aria: "Priorizar coste" },
  { key: "equilibrio", label: "Equilibrado", weights: [4, 4, 2] as const, aria: "Priorizar equilibrio" },
  { key: "resistencia", label: "Priorizar resistencia", weights: [1, 7, 2] as const, aria: "Priorizar resistencia" },
] as const;

function PriorityExplorerScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [preset, setPreset] = useState(0);
  const w = PRESETS[preset].weights;
  const scores = BRIDGE_IDEAS.map((idea) => ({ ...idea, val: weightedScore(idea.scores, w) }));
  const best = Math.max(...scores.map((s) => s.val));

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cómo cambian las puntuaciones al cambiar las prioridades">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Simulador · impacto de los pesos" />

      {PRESETS.map((p, k) => (
        <ToggleChip
          key={p.key}
          x={26 + k * 146}
          y={38}
          w={136}
          h={26}
          label={p.label}
          active={preset === k}
          color={k === 0 ? TPAL.copperMid : k === 1 ? TPAL.blueprint : TPAL.ok}
          ariaLabel={p.aria}
          onClick={() => setPreset(k)}
        />
      ))}

      <Badge x={240} y={84} text={`Pesos actuales → coste: ${w[0]} · resistencia: ${w[1]} · tiempo: ${w[2]}`} tone="neutral" w={340} />

      {scores.map((s, k) => {
        const y = 112 + k * 58;
        const win = s.val === best;
        const barW = q((s.val / 5) * 260);
        return (
          <g key={s.id}>
            <rect x={26} y={y} width={428} height={46} rx={8} fill="#ffffff" stroke={win ? TPAL.ok : TPAL.panelBorder} strokeWidth={win ? 1.8 : 1.1} />
            <text x={40} y={y + 21} fontSize={11.5} fontWeight={700} fill={win ? TPAL.ok : TPAL.ink}>
              {`${s.id}. ${s.name}`}
            </text>
            <text x={40} y={y + 37} fontSize={9.5} fill={TPAL.muted}>
              {`notas: ${s.scores[0]} · ${s.scores[1]} · ${s.scores[2]}`}
            </text>
            <rect x={172} y={y + 15} width={210} height={14} rx={4} fill="#e2e8f0" />
            <rect x={172} y={y + 15} width={q((barW / 260) * 210)} height={14} rx={4} fill={win ? TPAL.ok : TPAL.blueprint} />
            <Badge x={418} y={y + 22} text={num(s.val)} tone={win ? "ok" : "blue"} w={56} />
          </g>
        );
      })}

      {beat >= 1 && <Badge x={240} y={298} text="Cambiar los pesos puede cambiar la idea ganadora" tone="blue" w={320} />}
    </svg>
  );
}

function MatrixChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const weights = [state.wCost, state.wRes, state.wTime] as const;
  const sum = state.wCost + state.wRes + state.wTime;
  const scores = BRIDGE_IDEAS.map((idea) => ({ ...idea, val: weightedScore(idea.scores, weights) }));
  const best = Math.max(...scores.map((s) => s.val));
  const weightCard = (
    x: number,
    title: string,
    value: number,
    ariaLabel: string,
    color: string,
    apply: (next: number) => void,
  ) => {
    const cx = x + 70;
    const onKey = (e: KeyboardEvent<SVGGElement>) => {
      if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault();
        e.stopPropagation();
        apply(Math.min(6, value + 1));
      } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        e.preventDefault();
        e.stopPropagation();
        apply(Math.max(1, value - 1));
      } else if (e.key === "Home") {
        e.preventDefault();
        e.stopPropagation();
        apply(1);
      } else if (e.key === "End") {
        e.preventDefault();
        e.stopPropagation();
        apply(6);
      }
    };
    return (
      <g key={title}>
        <rect x={x} y={244} width={140} height={52} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
        <text x={cx} y={260} textAnchor="middle" fontSize={9} fontWeight={700} fill={TPAL.muted}>
          {title}
        </text>
        <g
          role="button"
          tabIndex={value > 1 ? 0 : -1}
          aria-label={`Reducir peso de ${title.toLowerCase()}`}
          aria-disabled={value <= 1}
          data-notebook-interactive="true"
          style={{ cursor: value > 1 ? "pointer" : "default", opacity: value > 1 ? 1 : 0.45 }}
          onClick={(e) => {
            e.stopPropagation();
            if (value > 1) apply(value - 1);
          }}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && value > 1) {
              e.preventDefault();
              e.stopPropagation();
              apply(value - 1);
            }
          }}
        >
          <rect x={x + 10} y={268} width={28} height={20} rx={5} fill="#ffffff" stroke={color} strokeWidth={1.3} />
          <text x={x + 24} y={282} textAnchor="middle" fontSize={12} fontWeight={700} fill={color} pointerEvents="none">
            −
          </text>
        </g>

        <g
          role="button"
          tabIndex={0}
          aria-label={ariaLabel}
          data-notebook-interactive="true"
          style={{ cursor: "ew-resize" }}
          onKeyDown={onKey}
        >
          <rect x={x + 44} y={268} width={52} height={20} rx={5} fill={`${color}18`} stroke={color} strokeWidth={1.1} />
          <text x={cx} y={282} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
            {value}
          </text>
        </g>

        <g
          role="button"
          tabIndex={value < 6 ? 0 : -1}
          aria-label={`Aumentar peso de ${title.toLowerCase()}`}
          aria-disabled={value >= 6}
          data-notebook-interactive="true"
          style={{ cursor: value < 6 ? "pointer" : "default", opacity: value < 6 ? 1 : 0.45 }}
          onClick={(e) => {
            e.stopPropagation();
            if (value < 6) apply(value + 1);
          }}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && value < 6) {
              e.preventDefault();
              e.stopPropagation();
              apply(value + 1);
            }
          }}
        >
          <rect x={x + 102} y={268} width={28} height={20} rx={5} fill="#ffffff" stroke={color} strokeWidth={1.3} />
          <text x={x + 116} y={282} textAnchor="middle" fontSize={12} fontWeight={700} fill={color} pointerEvents="none">
            +
          </text>
        </g>
      </g>
    );
  };

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ponderar los criterios del concurso de puentes">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Matriz del concurso · 10 ptos" />

      <Badge x={312} y={25} text={`suma: ${sum} / 10`} tone={sum === 10 ? "ok" : "warn"} w={88} />
      <Badge x={412} y={25} text={`resistencia: ${state.wRes}`} tone={state.wRes >= 5 ? "ok" : "warn"} w={92} />

      {scores.map((s, k) => {
        const y = 46 + k * 56;
        const win = s.val === best;
        const targetB = s.id === "B";
        const barW = q((s.val / 5) * 204);
        return (
          <g key={s.id}>
            <rect x={26} y={y} width={428} height={46} rx={8} fill="#ffffff" stroke={solved && targetB ? TPAL.ok : win ? TPAL.blueprint : TPAL.panelBorder} strokeWidth={win ? 1.7 : 1.1} />
            <text x={38} y={y + 20} fontSize={11.5} fontWeight={700} fill={win ? TPAL.ok : TPAL.ink}>
              {`${s.id}. ${s.name}`}
            </text>
            <text x={38} y={y + 36} fontSize={9.5} fill={TPAL.muted}>
              {`coste ${s.scores[0]} · res. ${s.scores[1]} · tiempo ${s.scores[2]}`}
            </text>
            <rect x={182} y={y + 16} width={204} height={14} rx={4} fill="#e2e8f0" />
            <rect x={182} y={y + 16} width={barW} height={14} rx={4} fill={targetB ? (win && s.val >= 4 ? TPAL.ok : TPAL.blueprint) : TPAL.steelDark} />
            <Badge x={418} y={y + 23} text={num(s.val)} tone={win ? "ok" : "neutral"} w={56} />
          </g>
        );
      })}

      {weightCard(18, "COSTE", state.wCost, `coste: ${state.wCost}`, TPAL.copperMid, (wCost) => wCost !== state.wCost && onSet({ wCost }))}
      {weightCard(170, "RESISTENCIA", state.wRes, `resistencia: ${state.wRes}`, TPAL.ok, (wRes) => wRes !== state.wRes && onSet({ wRes }))}
      {weightCard(322, "TIEMPO", state.wTime, `tiempo: ${state.wTime}`, TPAL.blueprint, (wTime) => wTime !== state.wTime && onSet({ wTime }))}
    </svg>
  );
}

export default function L03MatrizDecision() {
  const [state, setState] = useNotebookState("tec2-03", INITIAL, validate);
  const result = state.checked ? checkWeights(state.wCost, state.wRes, state.wTime) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Elegir con criterios",
      beats: 2,
      tutor: {
        say: ["La matriz de decisión evita discusiones sin fin dando números claros a cada criterio."],
        doubts: [{ id: "pesos", label: "¿Por qué no valen todos igual?", message: "Porque en un proyecto real no importa lo mismo un euro más que la seguridad o la resistencia." }],
      },
    },
    {
      title: "Calcular la media ponderada",
      beats: 3,
      tutor: {
        say: ["Se multiplica cada nota por su peso, se suman esos productos y se divide entre la suma de los pesos."],
        doubts: [{ id: "empate", label: "¿Qué hago si dos ideas empatan?", message: "Combina lo mejor de ambas o añade un criterio decisivo justificado." }],
      },
    },
    {
      title: "Cómo cambian las prioridades",
      beats: 2,
      tutor: {
        say: ["Una idea barata gana si el peso va al coste; una resistente gana si priorizas la carga."],
        doubts: [{ id: "trampa", label: "¿Se vale amañar los pesos?", message: "No: los pesos se deciden antes según los requisitos reales del proyecto." }],
      },
    },
    {
      title: "Pondera los criterios del puente",
      done: solved,
      tutor: {
        say: ["Reparte exactamente 10 puntos con resistencia ≥ 5 para que Celosía madera gane por encima de 4,00."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Prueba resistencia = 5, coste = 3 y tiempo = 2: suman 10 y Celosía madera gana con 4,30." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-03" title="Seleccionar la mejor solución" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; decidir con método">Elegir con criterios</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En lugar de elegir la idea que más gusta al azar, se listan criterios objetivos: cumplir requisitos, coste, resistencia, seguridad y facilidad de montaje.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se asigna un peso a cada criterio, se puntúa cada alternativa del 1 al 5 y se calcula su media ponderada.</p>
                  </Reveal>
                </div>
                <div>
                  <CriteriaFlowScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; fórmula paso a paso">Calcular la media ponderada</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cada fila de la matriz muestra el peso del criterio y la nota obtenida por esa idea.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Multiplicamos peso por nota en cada fila y sumamos tanto los pesos (16) como los productos (58).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Al dividir 58 entre 16 obtenemos la media ponderada: 3,63 puntos.</p>
                  </Reveal>
                </div>
                <div>
                  <CalculationScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; sensibilidad a los pesos">Cómo cambian las prioridades</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las notas de cada diseño no cambian, pero el ganador sí depende de qué priorice el pliego de condiciones.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cambia las prioridades arriba para comprobar cuándo gana una viga simple y cuándo gana una celosía.</p>
                    <Note tone="blue">Por eso los pesos deben fijarse al principio según las necesidades reales.</Note>
                  </Reveal>
                </div>
                <div>
                  <PriorityExplorerScene beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Pondera los criterios del puente</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Reparte exactamente 10 puntos entre coste, resistencia y tiempo dando peso ≥ 5 a la resistencia, de modo que «Celosía madera» gane superando 4,00 puntos.</p>
                <p className="nb-caption">Mueve los pesos y observa las barras comparativas en vivo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <MatrixChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
