"use client";

import type { Dispatch, KeyboardEvent, SetStateAction } from "react";
import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { FlowShape } from "./L47Diagramas";
import { Badge, CadBackdrop, ForceArrow, TPAL, TecDefs, ToggleChip, useLiveClock, useTecId } from "./dibujo-tec";
import { Board, SvgButton, runConditional, type World } from "./robot";

/** Tecnología 1.º ESO · 07 Pensamiento computacional · 5. Condiciones y decisiones. */

/** Reto: «repetir n veces: si hay muro delante, girar; si no, avanzar». Con giro a la izquierda llega en 6 repeticiones. */
export const WORLD: World = { w: 6, h: 4, walls: ["3,3"], start: { x: 0, y: 3, dir: 0 }, goal: { x: 2, y: 0 } };
export const MAX_N = 16;
const SIDE_NAME = { L: "izquierda", R: "derecha" } as const;

type State = { n: number; side: "L" | "R"; checked: boolean };
const INITIAL: State = { n: 1, side: "R", checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const n = typeof s.n === "number" && Number.isInteger(s.n) && s.n >= 1 && s.n <= MAX_N ? s.n : INITIAL.n;
  return { n, side: s.side === "L" ? "L" : "R", checked: s.checked === true };
};

export function checkDecision(n: number, side: "L" | "R") {
  const r = runConditional(WORLD, n, side);
  if (!r.atGoal) return { ok: false, message: `Tras ${n} repeticiones girando a la ${SIDE_NAME[side]}, el robot no está en la meta. Sigue el recorrido y mira dónde decide girar.` };
  return { ok: true, message: `Conseguido: con ${n} repeticiones girando a la ${SIDE_NAME[side]}, el robot decide en cada paso y acaba en la meta.` };
}

function L49Body({
  page,
  beat,
  state,
  setState,
}: {
  page: number;
  beat: number;
  state: State;
  setState: Dispatch<SetStateAction<State>>;
}) {
  const id = useTecId();
  const [wallFront, setWallFront] = useState(true);
  const [raining, setRaining] = useState(true);
  const t = useLiveClock(page === 2, 1.2);

  if (page === 0) {
    const condArrow = `${id}-cond-arrow`;
    const activeYes = beat === 0 || wallFront;
    const activeNo = beat >= 1 && !wallFront;

    return (
      <>
        <PageHeading eyebrow="Explicar; una pregunta, dos caminos">Si…, entonces…, si no…</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>«Si hay muro delante, girar» solo gira cuando la condición es verdadera.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Con «si no» se añade lo que hay que hacer cuando es falsa: «si no, avanzar». Siempre se ejecuta una de las dos ramas, nunca las dos.</p>
              <Note tone="blue">Las condiciones permiten que un programa reaccione a lo que encuentra.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Decisión: si hay muro delante girar, si no avanzar">
              <defs>
                <marker id={condArrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                  <path d="M0,0 L10,5 L0,10 z" fill={TPAL.muted} />
                </marker>
              </defs>
              <TecDefs id={id} />
              <CadBackdrop id={id} title="DECISIÓN · DOS CAMINOS EXCLUYENTES" />

              {beat >= 1 && (
                <ToggleChip
                  x={288}
                  y={16}
                  w={172}
                  h={22}
                  label={wallFront ? "Sensor: muro delante" : "Sensor: camino libre"}
                  ariaLabel="Simular muro delante o camino libre"
                  active={wallFront}
                  color={TPAL.warn}
                  onClick={() => setWallFront((v) => !v)}
                />
              )}

              <rect x={22} y={46} width={436} height={246} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <FlowShape shape={2} x={240} y={102} w={210} color={TPAL.warn} text="¿hay muro delante?" />

              {/* Rama SÍ -> girar */}
              <path d="M135,102 L106,102 L106,178" fill="none" stroke={activeYes ? TPAL.ok : TPAL.muted} strokeWidth={activeYes ? 2.4 : 1.4} markerEnd={`url(#${condArrow})`} />
              <Badge x={112} y={82} text="sí" tone={activeYes ? "ok" : "neutral"} w={36} />
              <FlowShape shape={1} x={106} y={200} w={132} color={activeYes ? TPAL.ok : TPAL.muted} text="girar" />

              {/* Rama NO -> avanzar */}
              {beat >= 1 && (
                <g>
                  <path d="M345,102 L374,102 L374,178" fill="none" stroke={activeNo ? TPAL.blueprint : TPAL.muted} strokeWidth={activeNo ? 2.4 : 1.4} markerEnd={`url(#${condArrow})`} />
                  <Badge x={368} y={82} text="no" tone={activeNo ? "blue" : "neutral"} w={36} />
                  <FlowShape shape={1} x={374} y={200} w={132} color={activeNo ? TPAL.blueprint : TPAL.muted} text="avanzar" />
                  <Badge
                    x={240}
                    y={260}
                    text={wallFront ? "camino elegido: sí → girar" : "camino elegido: no → avanzar"}
                    tone={wallFront ? "ok" : "blue"}
                    w={230}
                  />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const firstActive = beat >= 1 && raining;
    const secondActive = beat >= 1 && !raining;

    return (
      <>
        <PageHeading eyebrow="Explicar; condiciones encadenadas">La primera que se cumple</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Si llueve, coger el paraguas; si no, si hace más de 25 °C, coger la gorra; si no, no coger nada.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Un día con lluvia y 30 °C se cumplen las dos condiciones, pero el programa coge solo el paraguas: la primera que es verdadera decide y el resto ni se mira.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Condiciones encadenadas: lluvia, calor y ninguna">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="CASCADA DE CONDICIONES (30 °C)" />

              {beat >= 1 && (
                <ToggleChip
                  x={288}
                  y={16}
                  w={172}
                  h={22}
                  label={raining ? "Lluvia: SÍ (y 30 °C)" : "Lluvia: NO (y 30 °C)"}
                  ariaLabel="Activar o desactivar la lluvia en la cascada de condiciones"
                  active={raining}
                  color={TPAL.warn}
                  onClick={() => setRaining((v) => !v)}
                />
              )}

              <rect x={22} y={46} width={436} height={248} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />

              {/* Condición 1 */}
              <FlowShape shape={2} x={144} y={88} w={172} h={34} color={firstActive ? TPAL.warn : TPAL.blueprint} text="¿llueve?" />
              <ForceArrow x1={230} y1={88} x2={296} y2={88} color={firstActive ? TPAL.warn : TPAL.muted} width={2.2} label="sí" />
              <FlowShape shape={1} x={372} y={88} w={140} h={34} color={firstActive ? TPAL.warn : TPAL.muted} text="paraguas" />

              {/* Flecha si no -> Condición 2 */}
              <ForceArrow x1={144} y1={112} x2={144} y2={140} color={secondActive ? TPAL.ok : TPAL.muted} width={2.2} label="no" />
              <FlowShape shape={2} x={144} y={164} w={172} h={34} color={secondActive ? TPAL.ok : TPAL.blueprint} text="¿más de 25 °C?" />
              <ForceArrow x1={230} y1={164} x2={296} y2={164} color={secondActive ? TPAL.ok : TPAL.muted} width={2.2} label="sí" />
              <FlowShape shape={1} x={372} y={164} w={140} h={34} color={secondActive ? TPAL.ok : TPAL.muted} text="gorra" />

              {/* Flecha si no -> nada */}
              <ForceArrow x1={144} y1={188} x2={144} y2={216} color={TPAL.muted} width={2} label="no" />
              <FlowShape shape={1} x={144} y={236} w={140} h={32} color={TPAL.muted} text="nada" />

              {beat >= 1 && (
                <Badge
                  x={340}
                  y={240}
                  text={raining ? "lluvia y 30 °C: decide la primera" : "sin lluvia y 30 °C: pasa a la 2.ª"}
                  tone={raining ? "warn" : "ok"}
                  w={196}
                />
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkDecision(state.n, state.side) : null;
  const solved = result?.ok === true;
  const r = runConditional(WORLD, state.n, state.side);
  const changeN = (next: number) => {
    const clamped = Math.max(1, Math.min(MAX_N, Math.round(next)));
    setState((s) => (s.n === clamped ? s : { ...s, n: clamped, checked: false }));
  };
  const onRepKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : -1;
    changeN(state.n + dir);
  };

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">El robot que decide</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">El robot repite «si hay muro delante, girar; si no, avanzar». Elige hacia qué lado gira y cuántas veces se repite para que termine en la meta.</p>
          <p className="nb-caption">Pulsa el giro para cambiar de lado y ajusta las repeticiones con − / +. El recorrido se dibuja al momento.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: robot con una condición repetida">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="ROBOT CON SENSOR DE MURO" />

            <Board world={WORLD} gx={22} gy={46} s={38} result={r} color={solved ? TPAL.ok : TPAL.blueprint} pulse={t} />

            {/* Bloque visual de código condicional */}
            <rect x={264} y={44} width={196} height={164} rx={8} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.5} />
            <rect x={264} y={44} width={196} height={28} rx={7} fill={TPAL.accentSoft} />
            <text x={278} y={62} fontSize={12.5} fontWeight={700} fill={TPAL.accent}>
              {`repetir ${state.n} veces:`}
            </text>
            <text x={282} y={92} fontSize={12} fontWeight={600} fill={TPAL.ink}>
              si hay muro delante:
            </text>
            <SvgButton
              x={290}
              y={102}
              w={156}
              label={`girar a la ${SIDE_NAME[state.side]}`}
              aria={`giro: ${SIDE_NAME[state.side]}`}
              onPress={() => setState((s) => ({ ...s, side: s.side === "L" ? "R" : "L", checked: false }))}
              color={TPAL.accent}
            />
            <text x={282} y={152} fontSize={12} fontWeight={600} fill={TPAL.ink}>
              si no:
            </text>
            <Badge x={362} y={178} text="↑ avanzar" tone="blue" w={120} />

            {/* Barra inferior de repeticiones (− 1 / n veces / + 1) */}
            <g>
              <g
                role="button"
                tabIndex={state.n > 1 ? 0 : -1}
                aria-label="Quitar una repetición"
                aria-disabled={state.n <= 1}
                data-notebook-interactive="true"
                style={{ cursor: state.n > 1 ? "pointer" : "default", opacity: state.n > 1 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.n > 1) changeN(state.n - 1);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.n > 1) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeN(state.n - 1);
                  }
                }}
              >
                <rect x={114} y={266} width={68} height={30} rx={7} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.4} />
                <text x={148} y={285} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  − 1
                </text>
              </g>
              <g
                role="button"
                tabIndex={0}
                aria-label={`repeticiones: ${state.n}`}
                data-notebook-interactive="true"
                style={{ cursor: "ew-resize" }}
                onKeyDown={onRepKey}
              >
                <rect x={190} y={266} width={100} height={30} rx={7} fill={solved ? TPAL.okSoft : TPAL.accentSoft} stroke={solved ? TPAL.ok : TPAL.accent} strokeWidth={1.4} />
                <text x={240} y={285} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                  {`${state.n} ${state.n === 1 ? "vez" : "veces"}`}
                </text>
              </g>
              <g
                role="button"
                tabIndex={state.n < MAX_N ? 0 : -1}
                aria-label="Añadir una repetición"
                aria-disabled={state.n >= MAX_N}
                data-notebook-interactive="true"
                style={{ cursor: state.n < MAX_N ? "pointer" : "default", opacity: state.n < MAX_N ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.n < MAX_N) changeN(state.n + 1);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.n < MAX_N) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeN(state.n + 1);
                  }
                }}
              >
                <rect x={298} y={266} width={68} height={30} rx={7} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.4} />
                <text x={332} y={285} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  + 1
                </text>
              </g>
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L49Condiciones() {
  const [state, setState] = useNotebookState("tec1-49", INITIAL, validate);
  const solved = state.checked && checkDecision(state.n, state.side).ok;

  const pages: NotebookPage[] = [
    {
      title: "Si…, entonces…, si no…",
      beats: 2,
      tutor: {
        say: ["Una condición es una pregunta de sí o no. Según la respuesta, el programa sigue un camino u otro."],
        doubts: [{ id: "sinno", label: "¿El «si no» es obligatorio?", message: "No. Sin «si no», cuando la condición es falsa el programa simplemente sigue con lo siguiente." }],
      },
    },
    {
      title: "La primera que se cumple",
      beats: 2,
      tutor: {
        say: ["Con varias condiciones encadenadas, se ejecuta solo la rama de la primera que es verdadera."],
        doubts: [{ id: "orden", label: "¿Importa el orden de las condiciones?", message: "Sí: si dos se cumplen a la vez, gana la que está antes." }],
      },
    },
    {
      title: "El robot que decide",
      done: solved,
      tutor: {
        say: ["El mismo programa sirve en cualquier casilla: el robot mira delante y decide."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Al llegar al muro, ¿hacia qué lado queda la meta para el robot?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-49" title="Condiciones y decisiones" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L49Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
