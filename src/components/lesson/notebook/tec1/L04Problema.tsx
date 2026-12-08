"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Card } from "./piezas";

/** Tecnología 1.º ESO · 01 La tecnología y el proceso tecnológico · 4. Identificar un problema y buscar información. */

/** Reto: portalápices de madera con agujeros cada 2,5 cm. Requisito: al menos 10 lápices.
 *  Restricción: sale de un recorte de 10 × 8 cm → como mucho 4 columnas y 3 filas. Solo 4 × 3 cumple las dos. */
export const PITCH = 2.5;
export const BOARD_W = 10;
export const BOARD_H = 8;
export const NEEDED = 10;

type State = { cols: number; rows: number; checked: boolean };
const INITIAL: State = { cols: 1, rows: 1, checked: false };
const int = (v: unknown, lo: number, hi: number) => (typeof v === "number" && Number.isInteger(v) && v >= lo && v <= hi ? v : lo);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { cols: int(s.cols, 1, 6), rows: int(s.rows, 1, 5), checked: s.checked === true };
};

export const fits = (cols: number, rows: number) => cols * PITCH <= BOARD_W && rows * PITCH <= BOARD_H;

export function checkHolder(cols: number, rows: number) {
  const n = cols * rows;
  const ok = fits(cols, rows);
  if (ok && n >= NEEDED) return { ok: true, message: `Conseguido: 4 × 3 = ${n} agujeros, al menos 10 lápices (requisito), en un bloque de 10 × 7,5 cm que sale del recorte (restricción).` };
  if (!ok) return { ok: false, message: `${cols} × ${rows} agujeros piden un bloque de ${num(cols * PITCH, 1)} × ${num(rows * PITCH, 1)} cm: no sale del recorte de 10 × 8 cm. Incumple una restricción.` };
  return { ok: false, message: `Caben ${n} lápices: el bloque sale del recorte, pero no cumple el requisito de 10.` };
}

/** Recorte del reto: 16 px por cm. */
const PX = 16;
const BX = 150;
const BY = 30;

export default function L04Problema() {
  const [state, setState] = useNotebookState("tec1-04", INITIAL, validate);
  const result = state.checked ? checkHolder(state.cols, state.rows) : null;
  const solved = result?.ok === true;
  const ok = fits(state.cols, state.rows);
  const holes = Array.from({ length: state.cols * state.rows }, (_, k) => ({ c: k % state.cols, r: Math.floor(k / state.cols) }));

  const pages: NotebookPage[] = [
    {
      title: "Definir bien el problema",
      beats: 2,
      tutor: {
        say: ["Un buen proyecto empieza por un enunciado preciso: qué pasa, a quién afecta y con qué límites."],
        doubts: [{ id: "informacion", label: "¿Y dónde busco información?", message: "Observa objetos parecidos, consulta fuentes con autor y fecha (libros, museos, universidades) y contrasta al menos dos. Pregunta también a quien lo va a usar." }],
      },
    },
    {
      title: "Requisitos y restricciones",
      beats: 3,
      tutor: {
        say: ["Los requisitos dicen lo que la solución debe lograr; las restricciones, los límites en los que hay que trabajar."],
        doubts: [{ id: "criterio", label: "¿Qué es un criterio de éxito?", message: "Una prueba que dice si funciona: «¿caben 10 lápices?», «¿aguanta 5 kg?». Tiene que poder medirse." }],
      },
    },
    {
      title: "Diseña el portalápices",
      done: solved,
      tutor: {
        say: ["Elige cuántas columnas y filas de agujeros tiene el portalápices para cumplir el requisito sin salirte del recorte."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cada agujero ocupa 2,5 cm. En 10 cm caben 4 columnas; en 8 cm, 3 filas." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-04" title="Identificar un problema y buscar información" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · enunciados precisos">Definir bien el problema</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>«Hay que hacer algo con las mochilas» no dice qué construir ni cómo saber si ha salido bien.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un enunciado preciso fija cuánto, con qué y hasta dónde: 25 mochilas sin tocar el suelo, con madera del taller y como mucho 20 €.</p>
                    <Note tone="blue">Cuanto más concreto el enunciado, más fácil evaluar el resultado.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Enunciado vago frente a enunciado preciso">
                    <Card x={240} y={70} w={360} h={50} label="«Hay que hacer algo con las mochilas»" color={C.curve} />
                    {beat >= 1 && <Card x={240} y={160} w={360} h={44} label="qué: colgar 25 mochilas sin tocar el suelo" color={C.tangent} />}
                    {beat >= 1 && <Card x={240} y={214} w={360} h={44} label="con qué: madera del taller" color={C.tangent} />}
                    {beat >= 1 && <Card x={240} y={268} w={360} h={44} label="límite: 20 € como mucho" color={C.tangent} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · lo que debe cumplir y sus límites">Requisitos y restricciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Requisito: lo que la solución debe cumplir. Un portalápices tiene que sostener al menos 10 lápices.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Restricción: un límite del proyecto. Solo hay un recorte de madera de 10 × 8 cm.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Criterio de éxito: la prueba final. Se meten 10 lápices y se comprueba que caben.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Requisito, restricción y criterio de un portalápices">
                    <Card x={240} y={70} w={300} h={50} label="requisito" sub="al menos 10 lápices" color={C.tangent} />
                    {beat >= 1 && <Card x={240} y={160} w={300} h={50} label="restricción" sub="recorte de 10 × 8 cm" color={C.derivative} />}
                    {beat >= 2 && <Card x={240} y={250} w={300} h={50} label="criterio de éxito" sub="meter 10 lápices y ver que caben" color={C.curve} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Diseña el portalápices</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El portalápices debe sostener al menos 10 lápices y salir de un recorte de madera de 10 × 8 cm. Cada agujero ocupa un cuadrado de 2,5 cm.</p>
                <p className="nb-caption">Arrastra los puntos de las escalas de columnas y filas. El rectángulo gris es el recorte.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: columnas y filas de agujeros del portalápices">
                  <rect x={BX} y={BY} width={BOARD_W * PX} height={BOARD_H * PX} fill={`${C.muted}22`} stroke={C.muted} strokeDasharray="5 4" />
                  <text x={BX + BOARD_W * PX} y={BY - 8} textAnchor="end" fontSize={12} fill={C.muted}>
                    recorte 10 × 8 cm
                  </text>
                  <rect x={BX} y={BY} width={state.cols * PITCH * PX} height={state.rows * PITCH * PX} fill={`${solved ? C.tangent : ok ? C.secant : C.curve}33`} stroke={solved ? C.tangent : ok ? C.ink : C.curve} strokeWidth={2} />
                  {holes.map(({ c, r }) => (
                    <circle key={`${c}-${r}`} cx={BX + (c + 0.5) * PITCH * PX} cy={BY + (r + 0.5) * PITCH * PX} r={11} fill="#fff" stroke={C.ink} />
                  ))}
                  <text x={12} y={120} fontSize={13} fill={state.cols * state.rows >= NEEDED ? C.tangent : C.ink}>
                    {`${state.cols * state.rows} lápices`}
                  </text>
                  <text x={12} y={144} fontSize={12} fill={ok ? C.muted : C.curve}>
                    {ok ? "cabe en el recorte" : "se sale del recorte"}
                  </text>
                  <Scale x0={150} y={268} width={200} min={1} max={6} step={1} value={state.cols} label="columnas" unit="" color={C.point} onChange={(v) => setState((s) => (s.cols === v ? s : { ...s, cols: v, checked: false }))} />
                  <Scale x0={150} y={302} width={200} min={1} max={5} step={1} value={state.rows} label="filas" unit="" color={C.derivative} onChange={(v) => setState((s) => (s.rows === v ? s : { ...s, rows: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
