"use client";

import type { Dispatch, SetStateAction } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { Badge, CadBackdrop, ForceArrow, TPAL, TecDefs, q, useLiveClock, useTecId } from "./dibujo-tec";
import { Board, Strip, run, validProgram, type Cmd, type World } from "./robot";

/** Tecnología 1.º ESO · 07 Pensamiento computacional · 7. Programación por bloques y depuración. */

/** Reto: un programa de 11 bloques choca en el bloque 8; el error está en el bloque 7 (derecha en vez de izquierda). */
export const WORLD: World = { w: 6, h: 4, walls: ["4,0", "4,1", "2,2", "3,3"], start: { x: 0, y: 0, dir: 0 }, goal: { x: 5, y: 3 } };
export const BUGGY: Cmd[] = ["A", "A", "A", "R", "A", "A", "R", "A", "A", "R", "A"];
const NEXT: Record<Cmd, Cmd> = { A: "L", L: "R", R: "A" };

type State = { program: Cmd[]; checked: boolean };
const INITIAL: State = { program: BUGGY, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { program: validProgram(s.program, BUGGY.length) && s.program.length === BUGGY.length ? s.program : BUGGY, checked: s.checked === true };
};

export function checkDebug(program: readonly Cmd[]) {
  const r = run(WORLD, program);
  const changed = program.filter((c, k) => c !== BUGGY[k]).length;
  if (r.crashed) return { ok: false, message: `El robot choca en el bloque ${r.trace.length - 1}. El fallo suele estar en un bloque anterior: ¿hacia dónde mira el robot justo antes?` };
  if (!r.atGoal) return { ok: false, message: "Ya no choca, pero el robot no termina en la meta." };
  return { ok: true, message: `Conseguido: ${changed === 1 ? "cambiando un solo bloque" : `cambiando ${changed} bloques`}, el robot llega a la meta. Probar, localizar el fallo y corregirlo es depurar.` };
}

function BlockCard({ x, y, title, sub, color }: { x: number; y: number; title: string; sub: string; color: string }) {
  return (
    <g>
      <rect x={q(x)} y={q(y)} width={196} height={54} rx={7} fill="#ffffff" stroke={color} strokeWidth={1.4} />
      <rect x={q(x)} y={q(y)} width={196} height={54} rx={7} fill={color} fillOpacity={0.09} />
      <rect x={q(x + 16)} y={q(y)} width={26} height={4} rx={1.5} fill={color} />
      <text x={q(x + 98)} y={q(y + 24)} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={color}>
        {title}
      </text>
      <text x={q(x + 98)} y={q(y + 42)} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        {sub}
      </text>
    </g>
  );
}

function L51Body({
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
  const t = useLiveClock(true, 1.2);

  if (page === 0) {
    return (
      <>
        <PageHeading eyebrow="Explicar; piezas que encajan">Programar con bloques</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>En un entorno de bloques, como Scratch, las instrucciones están agrupadas por colores: movimiento, apariencia, sonido…</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Los bloques de control (repetir, si…, entonces) abrazan a otros: así se construyen bucles y condiciones. Las variables guardan datos.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Categorías de bloques: movimiento, apariencia, control y variables">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="CATEGORÍAS DE BLOQUES ENCAJABLES" />

              <BlockCard x={32} y={48} title="movimiento" sub="avanzar, girar" color={TPAL.blueprint} />
              <BlockCard x={252} y={48} title="apariencia" sub="decir, cambiar disfraz" color={TPAL.accent} />

              {beat >= 1 && (
                <g>
                  <BlockCard x={32} y={118} title="control" sub="repetir, si…, entonces" color={TPAL.warn} />
                  <BlockCard x={252} y={118} title="variables" sub="fijar, sumar" color={TPAL.ok} />

                  {/* Bloque C encajado ejemplo */}
                  <rect x={32} y={192} width={416} height={106} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                  <path
                    d="M52,206 L252,206 L252,230 L80,230 L80,266 L252,266 L252,284 L52,284 Z"
                    fill={TPAL.warnSoft}
                    stroke={TPAL.warn}
                    strokeWidth={1.6}
                    strokeLinejoin="round"
                  />
                  <text x={64} y={222} fontSize={11.5} fontWeight={700} fill={TPAL.warn}>
                    repetir 4 veces
                  </text>
                  <rect x={86} y={236} width={140} height={24} rx={4} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.3} />
                  <text x={156} y={252} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={TPAL.blueprintDark}>
                    ↑ avanzar
                  </text>
                  <Badge x={352} y={244} text="encaja sin errores" tone="ok" w={140} />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const phaseIdx = beat >= 1 ? Math.floor(t * 1.1) % 4 : Math.floor(t * 1.1) % 2;
    const stages = [
      { x: 240, y: 66, label: "1. probar", color: TPAL.blueprint, show: true },
      { x: 374, y: 162, label: "2. localizar", color: TPAL.warn, show: true },
      { x: 240, y: 266, label: "3. corregir una cosa", color: TPAL.ok, show: beat >= 1 },
      { x: 106, y: 162, label: "4. volver a probar", color: TPAL.accent, show: beat >= 1 },
    ];

    return (
      <>
        <PageHeading eyebrow="Explicar; probar, localizar, corregir">Depurar con método</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Primero se ejecuta el programa y se observa dónde se separa de lo esperado. El fallo suele estar justo antes de ese punto.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Se cambia una sola cosa y se vuelve a probar. Si no se arregla, se deshace el cambio y se busca otra causa.</p>
              <Note tone="blue">Depurar es un ciclo: probar, localizar, corregir, volver a probar.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ciclo de depuración: probar, localizar, corregir, volver a probar">
              <TecDefs id={id} />
              <CadBackdrop id={id} title="CICLO DE DEPURACIÓN CON MÉTODO" />

              <rect x={22} y={40} width={436} height={260} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />

              <ForceArrow x1={314} y1={72} x2={364} y2={136} color={TPAL.steelStroke} width={2.2} />
              {beat >= 1 && <ForceArrow x1={364} y1={186} x2={314} y2={252} color={TPAL.steelStroke} width={2.2} />}
              {beat >= 1 && <ForceArrow x1={166} y1={252} x2={116} y2={186} color={TPAL.steelStroke} width={2.2} />}
              {beat >= 1 && <ForceArrow x1={116} y1={136} x2={166} y2={72} color={TPAL.steelStroke} width={2.2} />}

              {stages.map(
                (st, idx) =>
                  st.show && (
                    <g key={st.label}>
                      <rect
                        x={st.x - 76}
                        y={st.y - 20}
                        width={152}
                        height={40}
                        rx={8}
                        fill={phaseIdx === idx ? st.color : "#ffffff"}
                        stroke={st.color}
                        strokeWidth={phaseIdx === idx ? 2.2 : 1.5}
                      />
                      <text x={st.x} y={st.y + 4.5} textAnchor="middle" fontSize={12} fontWeight={700} fill={phaseIdx === idx ? "#ffffff" : st.color}>
                        {st.label}
                      </text>
                    </g>
                  ),
              )}

              <Badge x={240} y={162} text="1 cambio cada vez" tone="neutral" w={122} />
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkDebug(state.program) : null;
  const solved = result?.ok === true;
  const r = run(WORLD, state.program);

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Arregla el programa</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Este programa debería llevar el robot a la meta, pero choca. Encuentra el bloque equivocado y cámbialo, sin añadir ni quitar bloques.</p>
          <p className="nb-caption">Pulsa un bloque para cambiarlo: avanzar → girar a la izquierda → girar a la derecha. El recorrido se dibuja al momento.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: programa con un error que hace chocar al robot">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="DEPURACIÓN · LOCALIZA Y CORRIGE EL BUG" />

            <Board world={WORLD} gx={120} gy={40} s={38} result={r} color={solved ? TPAL.ok : TPAL.blueprint} pulse={t} />

            <rect x={22} y={208} width={436} height={90} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
            <Strip
              program={state.program}
              x0={32}
              y0={224}
              highlight={r.crashed ? r.trace.length - 2 : undefined}
              onPick={(k) => setState((s) => ({ program: s.program.map((c, i) => (i === k ? NEXT[c] : c)), checked: false }))}
            />
            {Array.from({ length: BUGGY.length }, (_, k) => (
              <text key={k} x={32 + k * 38 + 17} y={266} textAnchor="middle" fontSize={10} fontWeight={600} fill={k === r.trace.length - 2 && r.crashed ? TPAL.warn : TPAL.muted}>
                {k + 1}
              </text>
            ))}
            <Badge
              x={240}
              y={284}
              text={r.crashed ? `choca en bloque ${r.trace.length - 1}: revisa el giro anterior` : r.atGoal ? "llega a la meta sin choques" : "sin choques, ajusta el camino"}
              tone={r.crashed ? "warn" : r.atGoal ? "ok" : "blue"}
              w={290}
            />
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L51Depuracion() {
  const [state, setState] = useNotebookState("tec1-51", INITIAL, validate);
  const solved = state.checked && checkDebug(state.program).ok;

  const pages: NotebookPage[] = [
    {
      title: "Programar con bloques",
      beats: 2,
      tutor: {
        say: ["En los lenguajes de bloques cada instrucción es una pieza que encaja con otras. No hay errores de escritura."],
        doubts: [{ id: "real", label: "¿Es programación de verdad?", message: "Sí: tiene secuencias, condiciones, bucles y variables, igual que un lenguaje escrito." }],
      },
    },
    {
      title: "Depurar con método",
      beats: 2,
      tutor: {
        say: ["Un error de programa se llama bug. Depurar es encontrarlo y corregirlo con método, no a ciegas."],
        doubts: [{ id: "varios", label: "¿Y si cambio varias cosas a la vez?", message: "Si funciona, no sabrás cuál era el fallo; si no funciona, no sabrás qué cambio estropeó qué. Mejor una cada vez." }],
      },
    },
    {
      title: "Arregla el programa",
      done: solved,
      tutor: {
        say: ["El programa choca. Busca el bloque equivocado y cámbialo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Mira el recorrido: después del bloque 7 el robot ya va hacia el muro." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-51" title="Programación por bloques y depuración" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L51Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
