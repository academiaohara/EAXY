"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Card, Link } from "./piezas";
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

export default function L50Bucles() {
  const [state, setState] = useNotebookState("tec1-50", INITIAL, validate);
  const result = state.checked ? checkLoop(state.body, state.n) : null;
  const solved = result?.ok === true;
  const r = run(WORLD, repeat(state.body, state.n));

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
    <Notebook lessonId="tec1-50" title="Repeticiones y bucles" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · un patrón, n veces">Repetir en vez de copiar</PageHeading>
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
                    <text x={30} y={60} fontSize={12} fill={C.muted}>
                      copiando
                    </text>
                    <Strip program={["A", "A", "A", "A", "A", "A"]} x0={30} y0={72} />
                    {beat >= 1 && (
                      <text x={30} y={170} fontSize={12} fill={C.muted}>
                        con un bucle
                      </text>
                    )}
                    {beat >= 1 && <rect x={30} y={182} width={240} height={50} rx={8} fill={`${C.point}14`} stroke={C.point} strokeWidth={1.6} />}
                    {beat >= 1 && (
                      <text x={44} y={212} fontSize={13} fill={C.point}>
                        repetir 6 veces:
                      </text>
                    )}
                    {beat >= 1 && <Strip program={["A"]} x0={180} y0={194} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · mientras se cumpla">Repetir mientras</PageHeading>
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
                    <Card x={240} y={60} w={300} h={44} label="mientras no haya muro delante" sub="avanzar" color={C.tangent} />
                    <Link x1={240} y1={82} x2={240} y2={112} color={C.tangent} />
                    <Card x={240} y={130} w={160} h={32} label="termina en el muro" color={C.tangent} />
                    {beat >= 1 && <Card x={240} y={210} w={300} h={44} label="mientras no esté en la meta" sub="girar" color={C.derivative} />}
                    {beat >= 1 && <path d="M390,200 C430,200 430,236 390,236" fill="none" stroke={C.derivative} strokeWidth={1.6} />}
                    {beat >= 1 && (
                      <text x={240} y={268} textAnchor="middle" fontSize={12} fill={C.derivative}>
                        no termina nunca
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Sube la escalera</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Escribe un cuerpo de hasta {MAX_BODY} bloques y elige cuántas veces se repite para que el robot suba la escalera hasta la meta.</p>
                <p className="nb-caption">Añade bloques al cuerpo con los botones y mueve la escala de repeticiones.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: bucle para subir una escalera">
                  <Board world={WORLD} gx={20} gy={14} s={36} result={r} color={solved ? C.tangent : C.curve} />
                  <Palette
                    x={300}
                    y={24}
                    full={state.body.length >= MAX_BODY}
                    empty={state.body.length === 0}
                    onAdd={(c) => setState((s) => (s.body.length >= MAX_BODY ? s : { ...s, body: [...s.body, c], checked: false }))}
                    onUndo={() => setState((s) => ({ ...s, body: s.body.slice(0, -1), checked: false }))}
                  />
                  <rect x={260} y={164} width={210} height={50} rx={8} fill={`${C.point}14`} stroke={C.point} strokeWidth={1.6} />
                  <text x={270} y={182} fontSize={12} fill={C.point}>
                    {`repetir ${state.n} veces:`}
                  </text>
                  <Strip program={state.body} x0={270} y0={186} />
                  <Scale x0={130} y={272} width={260} min={1} max={MAX_N} step={1} value={state.n} label="repeticiones" unit="" color={C.point} onChange={(n) => setState((s) => (s.n === n ? s : { ...s, n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
