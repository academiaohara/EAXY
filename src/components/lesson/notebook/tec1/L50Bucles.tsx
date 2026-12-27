"use client";

import type { Dispatch, KeyboardEvent, SetStateAction } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { Badge, CadBackdrop, TPAL, TecDefs, q, useLiveClock, useTecId } from "./dibujo-tec";
import { Board, Palette, Strip, repeat, run, validProgram, type Cmd, type World } from "./robot";

/** Tecnología 1.º ESO · 07 Pensamiento computacional · 6. Repeticiones y bucles. */

/** Reto: subir una escalera con un cuerpo de hasta 4 bloques repetido n veces (p. ej. avanzar, izquierda, avanzar, derecha × 4). */
export const WORLD: World = {
  w: 6,
  h: 5,
  walls: ["2,4", "3,4", "4,4", "5,4", "3,3", "4,3", "5,3", "4,2", "5,2", "5,1"],
  start: { x: 0, y: 4, dir: 0 },
  goal: { x: 4, y: 0 },
};
export const MAX_BODY = 4;
export const MAX_N = 8;

type State = { body: Cmd[]; n: number; checked: boolean };
const INITIAL: State = { body: [], n: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const n = typeof s.n === "number" && Number.isInteger(s.n) && s.n >= 1 && s.n <= MAX_N ? s.n : INITIAL.n;
  return { body: validProgram(s.body, MAX_BODY) ? s.body : [], n, checked: s.checked === true };
};

export function checkLoop(body: readonly Cmd[], n: number) {
  if (body.length === 0) return { ok: false, message: "El bucle está vacío: repetir nada no mueve al robot." };
  const r = run(WORLD, repeat(body, n));
  if (r.crashed) {
    const k = r.trace.length - 1;
    return { ok: false, message: `En la repetición ${Math.ceil(k / body.length)} el robot avanza contra un muro. ¿El cuerpo sube un peldaño entero y deja al robot mirando igual que al empezar?` };
  }
  if (!r.atGoal) return { ok: false, message: `Tras ${n} repeticiones el robot no está en la meta. Cuenta los peldaños.` };
  return { ok: true, message: `Conseguido: un cuerpo de ${body.length} bloques repetido ${n} veces sube la escalera; escrito sin bucle serían ${body.length * n} bloques.` };
}

function L50Body({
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
  const t = useLiveClock(true, 1.3);

  if (page === 0) {
    const iter = Math.floor(t * 1.4) % 6;
    return (
      <>
        <PageHeading eyebrow="Explicar; un patrón, n veces">Repetir en vez de copiar</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Para avanzar seis casillas se puede escribir «avanzar» seis veces.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Con un bucle basta «repetir 6 veces: avanzar». El robot hace lo mismo, pero el programa es más corto y, si hay que cambiar el número, se cambia en un solo sitio.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Seis bloques avanzar copiados frente a un bucle de seis repeticiones">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="COPIAR BLOQUES VS USAR UN BUCLE" />

              {/* Copiando 6 veces */}
              <rect x={24} y={44} width={432} height={96} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <Badge x={78} y={66} text="copiando" tone="neutral" w={82} />
              <Strip program={["A", "A", "A", "A", "A", "A"]} x0={42} y0={92} highlight={iter} />
              <Badge x={368} y={105} text="6 bloques iguales" tone="neutral" w={126} />

              {/* Con un bucle */}
              {beat >= 1 && (
                <g>
                  <rect x={24} y={156} width={432} height={138} rx={8} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.3} />
                  <Badge x={92} y={178} text="con un bucle" tone="accent" w={106} />
                  <path
                    d="M42,198 L256,198 L256,222 L72,222 L72,262 L256,262 L256,278 L42,278 Z"
                    fill={TPAL.accentSoft}
                    stroke={TPAL.accent}
                    strokeWidth={1.6}
                    strokeLinejoin="round"
                  />
                  <text x={54} y={214} fontSize={12} fontWeight={700} fill={TPAL.accent}>
                    repetir 6 veces:
                  </text>
                  <Strip program={["A"]} x0={82} y0={229} />
                  <Badge x={364} y={228} text={`vuelta ${iter + 1} de 6`} tone="ok" w={128} />
                  <text x={364} y={258} textAnchor="middle" fontSize={11} fill={TPAL.muted}>
                    un solo bloque dentro
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const stepWalk = Math.floor(t * 1.4) % 5;
    const robotX = 58 + Math.min(3, stepWalk) * 52;
    const spinDeg = q(t * 160);

    return (
      <>
        <PageHeading eyebrow="Explicar; mientras se cumpla">Repetir mientras</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>«Mientras no haya muro delante: avanzar» sirve para un pasillo de cualquier longitud: el robot comprueba la condición antes de cada vuelta.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Si dentro del bucle nada cambia la condición, el bucle no termina nunca: es un bucle infinito.</p>
              <Note tone="blue">«Mientras no esté en la meta: girar» gira sin moverse de casilla para siempre.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Bucle mientras que termina y bucle infinito">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="BUCLE MIENTRAS QUE TERMINA VS INFINITO" />

              {/* Bucle que termina en el muro */}
              <rect x={24} y={44} width={432} height={116} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.3} />
              <Badge x={156} y={64} text="mientras no haya muro delante: avanzar" tone="ok" w={244} />
              {[0, 1, 2, 3].map((k) => (
                <rect key={k} x={42 + k * 52} y={82} width={46} height={36} fill="#f8fafc" stroke="#dbe5f2" />
              ))}
              <rect x={250} y={82} width={36} height={36} fill={TPAL.steelStroke} stroke={TPAL.ink} />
              <circle cx={q(robotX)} cy={100} r={10} fill={TPAL.ok} stroke={TPAL.ink} strokeWidth={1.2} />
              <polygon points={`${q(robotX + 12)},100 ${q(robotX + 3)},95 ${q(robotX + 3)},105`} fill="#ffffff" />
              <Badge x={374} y={100} text={stepWalk >= 3 ? "termina en el muro" : "avanzando..."} tone="ok" w={128} />

              {/* Bucle infinito */}
              {beat >= 1 && (
                <g>
                  <rect x={24} y={176} width={432} height={122} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.3} />
                  <Badge x={156} y={196} text="mientras no esté en la meta: girar" tone="warn" w={236} />
                  <rect x={68} y={218} width={42} height={42} fill="#f8fafc" stroke="#dbe5f2" />
                  <g transform={`translate(89, 239) rotate(${spinDeg})`}>
                    <rect x={-10} y={-10} width={20} height={20} rx={4} fill={TPAL.warn} stroke={TPAL.ink} strokeWidth={1.2} />
                    <polygon points="12,0 3,-5 3,5" fill="#ffffff" />
                  </g>
                  <rect x={228} y={218} width={42} height={42} rx={5} fill={TPAL.okSoft} stroke={TPAL.ok} />
                  <text x={249} y={243} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ok}>
                    meta
                  </text>
                  <Badge x={368} y={240} text="no termina nunca" tone="warn" w={132} />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkLoop(state.body, state.n) : null;
  const solved = result?.ok === true;
  const r = run(WORLD, repeat(state.body, state.n));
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
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Sube la escalera</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Escribe un cuerpo de hasta {MAX_BODY} bloques y elige cuántas veces se repite para que el robot suba la escalera hasta la meta.</p>
          <p className="nb-caption">Añade bloques al cuerpo con los botones y ajusta las repeticiones con − / +.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: bucle para subir una escalera">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="PATRÓN DE ESCALERA · BUCLE DE HASTA 4 BLOQUES" />

            <Board world={WORLD} gx={18} gy={40} s={34} result={r} color={solved ? TPAL.ok : TPAL.blueprint} pulse={t} />
            <Palette
              x={304}
              y={38}
              full={state.body.length >= MAX_BODY}
              empty={state.body.length === 0}
              onAdd={(c) => setState((s) => (s.body.length >= MAX_BODY ? s : { ...s, body: [...s.body, c], checked: false }))}
              onUndo={() => setState((s) => ({ ...s, body: s.body.slice(0, -1), checked: false }))}
            />

            {/* Bloque C de repetición con cuerpo */}
            <rect x={244} y={176} width={218} height={68} rx={8} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.6} />
            <rect x={244} y={176} width={218} height={24} rx={7} fill={TPAL.accentSoft} />
            <text x={256} y={192} fontSize={12} fontWeight={700} fill={TPAL.accent}>
              {`repetir ${state.n} veces:`}
            </text>
            <Strip program={state.body} x0={256} y0={208} />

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

export default function L50Bucles() {
  const [state, setState] = useNotebookState("tec1-50", INITIAL, validate);
  const solved = state.checked && checkLoop(state.body, state.n).ok;

  const pages: NotebookPage[] = [
    {
      title: "Repetir en vez de copiar",
      beats: 2,
      tutor: {
        say: ["Un bucle repite un grupo de instrucciones. Se escribe una vez y se dice cuántas veces."],
        doubts: [{ id: "cambiar", label: "¿Qué gano si el programa ya funciona copiando?", message: "Si hay que cambiar algo, se cambia en un solo sitio. Y es más fácil leerlo." }],
      },
    },
    {
      title: "Repetir mientras",
      beats: 2,
      tutor: {
        say: ["A veces no se sabe cuántas veces hay que repetir: se repite mientras se cumpla una condición."],
        doubts: [{ id: "colgado", label: "¿Por eso a veces un programa se queda colgado?", message: "Es una de las causas: un bucle cuya condición nunca deja de cumplirse." }],
      },
    },
    {
      title: "Sube la escalera",
      done: solved,
      tutor: {
        say: ["Busca el patrón que se repite en cada peldaño y escríbelo una sola vez."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Un peldaño: un paso adelante y uno hacia arriba. Al acabar, el robot debe mirar como al principio." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-50" title="Repeticiones y bucles" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L50Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
