"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Card, Link } from "./piezas";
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

export default function L51Depuracion() {
  const [state, setState] = useNotebookState("tec1-51", INITIAL, validate);
  const result = state.checked ? checkDebug(state.program) : null;
  const solved = result?.ok === true;
  const r = run(WORLD, state.program);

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
    <Notebook lessonId="tec1-51" title="Programación por bloques y depuración" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · piezas que encajan">Programar con bloques</PageHeading>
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
                    <Card x={130} y={70} w={180} h={46} label="movimiento" sub="avanzar, girar" color={C.curve} />
                    <Card x={350} y={70} w={180} h={46} label="apariencia" sub="decir, cambiar disfraz" color={C.point} />
                    {beat >= 1 && <Card x={130} y={170} w={180} h={46} label="control" sub="repetir, si…, entonces" color={C.secant} />}
                    {beat >= 1 && <Card x={350} y={170} w={180} h={46} label="variables" sub="fijar, sumar" color={C.tangent} />}
                    {beat >= 1 && (
                      <g>
                        <path d="M60,230 L200,230 L200,246 L80,246 L80,276 L200,276 L200,292 L60,292 Z" fill={`${C.secant}22`} stroke={C.secant} strokeWidth={1.6} />
                        <text x={70} y={243} fontSize={11} fill={C.secant}>
                          repetir 4 veces
                        </text>
                        <rect x={86} y={250} width={100} height={22} rx={4} fill={`${C.curve}22`} stroke={C.curve} />
                        <text x={136} y={265} textAnchor="middle" fontSize={11} fill={C.curve}>
                          avanzar
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · probar, localizar, corregir">Depurar con método</PageHeading>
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
                    <Card x={240} y={50} w={160} h={40} label="probar" color={C.curve} />
                    <Link x1={320} y1={50} x2={380} y2={130} />
                    <Card x={380} y={160} w={160} h={40} label="localizar" color={C.secant} />
                    {beat >= 1 && <Link x1={380} y1={180} x2={320} y2={262} />}
                    {beat >= 1 && <Card x={240} y={270} w={160} h={40} label="corregir una cosa" color={C.tangent} />}
                    {beat >= 1 && <Link x1={160} y1={262} x2={100} y2={180} />}
                    {beat >= 1 && <Card x={100} y={160} w={160} h={40} label="volver a probar" color={C.point} />}
                    {beat >= 1 && <Link x1={100} y1={140} x2={160} y2={56} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Arregla el programa</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Este programa debería llevar el robot a la meta, pero choca. Encuentra el bloque equivocado y cámbialo, sin añadir ni quitar bloques.</p>
                <p className="nb-caption">Pulsa un bloque para cambiarlo: avanzar → girar a la izquierda → girar a la derecha. El recorrido se dibuja al momento.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: programa con un error que hace chocar al robot">
                  <Board world={WORLD} gx={120} gy={20} s={40} result={r} color={solved ? C.tangent : C.curve} />
                  <Strip
                    program={state.program}
                    x0={32}
                    y0={220}
                    highlight={r.crashed ? r.trace.length - 2 : undefined}
                    onPick={(k) => setState((s) => ({ program: s.program.map((c, i) => (i === k ? NEXT[c] : c)), checked: false }))}
                  />
                  {Array.from({ length: BUGGY.length }, (_, k) => (
                    <text key={k} x={32 + k * 38 + 17} y={262} textAnchor="middle" fontSize={10} fill={C.muted}>
                      {k + 1}
                    </text>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
