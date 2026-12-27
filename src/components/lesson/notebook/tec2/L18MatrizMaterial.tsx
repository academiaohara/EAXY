"use client";

import { useState, type KeyboardEvent } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, q, useTecId } from "../tec1/dibujo-tec";

/** Tecnología 2.º ESO · 03 Materiales y fabricación · 5. Elegir el material adecuado: matriz de decisión. */

export const DRONE_MATS = [
  { id: "A", name: "Acero", scores: [1, 5, 4] },
  { id: "B", name: "Aluminio", scores: [3, 4, 4] },
  { id: "C", name: "Fibra carbono", scores: [5, 5, 1] },
] as const;

export function droneScore(scores: readonly [number, number, number], weights: readonly [number, number, number]) {
  const numSum = scores[0] * weights[0] + scores[1] * weights[1] + scores[2] * weights[2];
  const den = weights[0] + weights[1] + weights[2];
  return Math.round((numSum / den) * 100) / 100;
}

export function checkDroneWeights(wLight: number, wRes: number, wCost: number) {
  const sum = wLight + wRes + wCost;
  if (sum !== 10) return { ok: false, message: `Los pesos suman ${sum} y deben sumar exactamente 10.` };
  if (wLight < 5) return { ok: false, message: `En un dron la ligereza es prioritaria (peso ≥ 5; ahora vale ${wLight}).` };
  const sA = droneScore(DRONE_MATS[0].scores, [wLight, wRes, wCost]);
  const sB = droneScore(DRONE_MATS[1].scores, [wLight, wRes, wCost]);
  const sC = droneScore(DRONE_MATS[2].scores, [wLight, wRes, wCost]);
  if (!(sC > sA && sC > sB)) {
    return { ok: false, message: `Fibra de carbono (${num(sC)}) aún no supera claramente a acero (${num(sA)}) y aluminio (${num(sB)}).` };
  }
  if (sC < 4.2) {
    return { ok: false, message: `Gana fibra de carbono (${num(sC)}), pero queda por debajo de 4,20; da algo más de peso a ligereza o resistencia.` };
  }
  return { ok: true, message: `Conseguido: pesos [${wLight}, ${wRes}, ${wCost}] suman 10 y gana fibra de carbono con ${num(sC)}.` };
}

type State = { wLight: number; wRes: number; wCost: number; checked: boolean };
const INITIAL: State = { wLight: 2, wRes: 2, wCost: 4, checked: false };
const inW = (v: unknown) => typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= 6;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    wLight: inW(s.wLight) ? (s.wLight as number) : INITIAL.wLight,
    wRes: inW(s.wRes) ? (s.wRes as number) : INITIAL.wRes,
    wCost: inW(s.wCost) ? (s.wCost as number) : INITIAL.wCost,
    checked: s.checked === true,
  };
};

function CriteriaScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="No existe un material perfecto para todos los usos">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Criterios según el uso" />
      {[
        { title: "Gancho de grúa", best: "Resistencia", tone: "blue" as const, y: 56 },
        { title: "Chasis de dron", best: "Ligereza", tone: "ok" as const, y: 132 },
        { title: "Envase desechable", best: "Bajo coste", tone: "warn" as const, y: 208 },
      ].map((c) => (
        <g key={c.title}>
          <rect x={28} y={c.y} width={424} height={60} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
          <text x={48} y={c.y + 35} fontSize={12.5} fontWeight={700} fill={TPAL.ink}>
            {c.title}
          </text>
          <Badge x={364} y={c.y + 30} text={c.best} tone={c.tone} w={122} />
        </g>
      ))}
    </svg>
  );
}

function PriorityExplorerScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [lightFirst, setLightFirst] = useState(false);
  const w: [number, number, number] = lightFirst ? [6, 3, 1] : [1, 3, 6];
  const rows = DRONE_MATS.map((m) => ({ ...m, val: droneScore(m.scores, w) }));
  const best = Math.max(...rows.map((r) => r.val));

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cómo cambian las puntuaciones al priorizar ligereza">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Puntuación ponderada" />

      {rows.map((r, k) => {
        const y = 52 + k * 62;
        const win = r.val === best;
        return (
          <g key={r.id}>
            <rect x={26} y={y} width={428} height={50} rx={8} fill="#ffffff" stroke={win ? TPAL.ok : TPAL.panelBorder} strokeWidth={win ? 1.8 : 1.1} />
            <text x={42} y={y + 30} fontSize={11.5} fontWeight={700} fill={win ? TPAL.ok : TPAL.ink}>
              {r.name}
            </text>
            <rect x={166} y={y + 18} width={210} height={14} rx={4} fill="#e2e8f0" />
            <rect x={166} y={y + 18} width={q((r.val / 5) * 210)} height={14} rx={4} fill={win ? TPAL.ok : TPAL.blueprint} />
            <Badge x={414} y={y + 25} text={num(r.val)} tone={win ? "ok" : "blue"} w={58} />
          </g>
        );
      })}

      {beat >= 1 && (
        <ToggleChip
          x={140}
          y={260}
          w={200}
          h={28}
          label="Priorizar ligereza"
          active={lightFirst}
          color={TPAL.ok}
          ariaLabel="Priorizar ligereza"
          onClick={() => setLightFirst((v) => !v)}
        />
      )}
    </svg>
  );
}

function FormulaScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ejemplo de media ponderada para elegir un material">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Cálculo de la media ponderada" />

      <rect x={28} y={62} width={424} height={176} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.4} />
      <text x={240} y={102} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={TPAL.blueprintDark}>
        P = Σ (peso · nota) / Σ pesos
      </text>
      <text x={240} y={142} textAnchor="middle" fontSize={12} fill={TPAL.ink}>
        Aluminio (pesos iguales): (4 + 3 + 5 + 3 + 3) / 5
      </text>
      <text x={240} y={178} textAnchor="middle" fontSize={15} fontWeight={700} fill={TPAL.ok}>
        = 18 / 5 = 3,6
      </text>
      <text x={240} y={210} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
        Los pesos se fijan ANTES de puntuar
      </text>
    </svg>
  );
}

function DroneMatrixChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const w: [number, number, number] = [state.wLight, state.wRes, state.wCost];
  const sum = state.wLight + state.wRes + state.wCost;
  const rows = DRONE_MATS.map((m) => ({ ...m, val: droneScore(m.scores, w) }));
  const best = Math.max(...rows.map((r) => r.val));

  const card = (x: number, title: string, value: number, aria: string, color: string, apply: (n: number) => void) => {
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
          aria-label={`Reducir ${title.toLowerCase()}`}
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
        <g role="button" tabIndex={0} aria-label={aria} data-notebook-interactive="true" style={{ cursor: "ew-resize" }} onKeyDown={onKey}>
          <rect x={x + 44} y={268} width={52} height={20} rx={5} fill={`${color}18`} stroke={color} strokeWidth={1.1} />
          <text x={cx} y={282} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
            {value}
          </text>
        </g>
        <g
          role="button"
          tabIndex={value < 6 ? 0 : -1}
          aria-label={`Aumentar ${title.toLowerCase()}`}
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
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ponderar criterios para un dron">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Matriz de dron · 10 ptos" />

      <Badge x={312} y={25} text={`suma: ${sum} / 10`} tone={sum === 10 ? "ok" : "warn"} w={88} />
      <Badge x={412} y={25} text={`ligereza: ${state.wLight}`} tone={state.wLight >= 5 ? "ok" : "warn"} w={88} />

      {rows.map((r, k) => {
        const y = 46 + k * 56;
        const win = r.val === best;
        const target = r.id === "C";
        return (
          <g key={r.id}>
            <rect x={26} y={y} width={428} height={46} rx={8} fill="#ffffff" stroke={solved && target ? TPAL.ok : win ? TPAL.blueprint : TPAL.panelBorder} strokeWidth={win ? 1.8 : 1.1} />
            <text x={38} y={y + 20} fontSize={11.5} fontWeight={700} fill={win ? TPAL.ok : TPAL.ink}>
              {`${r.id}. ${r.name}`}
            </text>
            <text x={38} y={y + 36} fontSize={9.5} fill={TPAL.muted}>
              {`lig. ${r.scores[0]} · res. ${r.scores[1]} · coste ${r.scores[2]}`}
            </text>
            <rect x={182} y={y + 16} width={204} height={14} rx={4} fill="#e2e8f0" />
            <rect x={182} y={y + 16} width={q((r.val / 5) * 204)} height={14} rx={4} fill={target ? (win && r.val >= 4.2 ? TPAL.ok : TPAL.blueprint) : TPAL.steelDark} />
            <Badge x={418} y={y + 23} text={num(r.val)} tone={win ? "ok" : "neutral"} w={56} />
          </g>
        );
      })}

      {card(18, "LIGEREZA", state.wLight, `ligereza: ${state.wLight}`, TPAL.ok, (wLight) => wLight !== state.wLight && onSet({ wLight }))}
      {card(170, "RESISTENCIA", state.wRes, `resistencia: ${state.wRes}`, TPAL.blueprint, (wRes) => wRes !== state.wRes && onSet({ wRes }))}
      {card(322, "COSTE", state.wCost, `coste: ${state.wCost}`, TPAL.copperMid, (wCost) => wCost !== state.wCost && onSet({ wCost }))}
    </svg>
  );
}

export default function L18MatrizMaterial() {
  const [state, setState] = useNotebookState("tec2-18", INITIAL, validate);
  const result = state.checked ? checkDroneWeights(state.wLight, state.wRes, state.wCost) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "No hay un material perfecto",
      beats: 1,
      tutor: {
        say: ["El mejor material depende siempre de la función del objeto y de los criterios que priorices."],
        doubts: [{ id: "honesta", label: "¿Cuándo es honesta una matriz?", message: "Cuando decides los pesos antes de puntuar y justificas cada nota." }],
      },
    },
    {
      title: "Cómo cambian las prioridades",
      beats: 2,
      tutor: {
        say: ["Al cambiar los pesos, la puntuación ponderada puede coronar a un material distinto."],
        doubts: [{ id: "peso", label: "¿Qué es un peso?", message: "Un número que indica cuánto importa un criterio frente a los demás." }],
      },
    },
    {
      title: "Cálculo de la media ponderada",
      beats: 1,
      tutor: {
        say: ["Multiplica cada nota por su peso, suma y divide entre la suma total de pesos."],
        doubts: [{ id: "iguales", label: "¿Si todos los pesos valen 1?", message: "Entonces la puntuación ponderada es la media normal." }],
      },
    },
    {
      title: "Pondera el chasis del dron",
      done: solved,
      tutor: {
        say: ["Reparte 10 puntos con ligereza ≥ 5 para que gane Fibra de carbono con al menos 4,20."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Prueba con ligereza 5, resistencia 4 y coste 1 (carbono = 4,60)." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-18" title="Elegir el material adecuado: matriz de decisión" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; criterios según uso">No hay un material perfecto</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Para comparar alternativas sin discutir «a ojo» usamos una matriz de decisión con criterios y pesos acordados antes de puntuar.</p>
                </div>
                <div>
                  <CriteriaScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; impacto de los pesos">Cómo cambian las prioridades</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si el coste domina, ganan materiales baratos. Si priorizas la ligereza, destacan los compuestos avanzados.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa «Priorizar ligereza» para ver cómo cambia el ranking.</p>
                  </Reveal>
                </div>
                <div>
                  <PriorityExplorerScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; fórmula">Cálculo de la media ponderada</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Cada nota se multiplica por su peso y se divide el total entre la suma de los pesos.</p>
                  <Note tone="blue">Con pesos iguales, coincide con la media aritmética.</Note>
                </div>
                <div>
                  <FormulaScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Pondera el chasis del dron</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Reparte exactamente 10 puntos entre ligereza, resistencia y coste (ligereza ≥ 5) para que gane Fibra de carbono superando 4,20.</p>
                <p className="nb-caption">Ajusta los pesos con − / + o las flechas del teclado.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <DroneMatrixChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
