"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { curvePath } from "./ondas";

/** Física 2.º Bachillerato · 6 El sonido · 2. Tono y timbre. */

/** Reto: imitar el perfil de un instrumento, y = sen x + 0,5·sen 2x + 0,25·sen 3x, sumando los armónicos 2 y 3. */
export const GOAL = { a2: 0.5, a3: 0.25 };
export const A_STEP = 0.25;

type State = { a2: number; a3: number; checked: boolean };
const INITIAL: State = { a2: 0, a3: 0, checked: false };
const okAmp = (v: unknown) => typeof v === "number" && Number.isInteger(v / A_STEP) && v >= 0 && v <= 1;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a2: okAmp(s.a2) ? (s.a2 as number) : 0, a3: okAmp(s.a3) ? (s.a3 as number) : 0, checked: s.checked === true };
};

/** Onda compuesta: fundamental de amplitud 1 más los armónicos 2 y 3. */
export const composite = (a2: number, a3: number, x: number) => Math.sin(x) + a2 * Math.sin(2 * x) + a3 * Math.sin(3 * x);

export function checkTimbre(a2: number, a3: number) {
  if (a2 === GOAL.a2 && a3 === GOAL.a3)
    return { ok: true, message: "Conseguido: fundamental + 0,5 del 2.º armónico + 0,25 del 3.º. Misma frecuencia que la fundamental sola (mismo tono), pero otra forma: otro timbre." };
  const bad: string[] = [];
  if (a2 !== GOAL.a2) bad.push(`el 2.º armónico ${a2 < GOAL.a2 ? "pesa poco" : "pesa demasiado"}`);
  if (a3 !== GOAL.a3) bad.push(`el 3.º armónico ${a3 < GOAL.a3 ? "pesa poco" : "pesa demasiado"}`);
  return { ok: false, message: `Todavía no encaja: ${bad.join(" y ")}.` };
}

const X0 = 50;
const W = 400;
const Y = 120;
const K = 34;
/** Dos períodos de la fundamental a lo ancho. */
const toX = (u: number) => X0 + (u / (4 * Math.PI)) * W;

export default function L29Timbre() {
  const [state, setState] = useNotebookState("fis2b-29", INITIAL, validate);
  const result = state.checked ? checkTimbre(state.a2, state.a3) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.secant;
  const change = (key: "a2" | "a3") => (v: number) => setState((s) => (s[key] === v ? s : { ...s, [key]: v, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Cualidades del sonido",
      beats: 3,
      tutor: {
        say: ["Tres cualidades distinguen un sonido de otro, y cada una corresponde a una magnitud de la onda."],
        doubts: [{ id: "audible", label: "¿Qué frecuencias oímos?", message: "Entre unos 20 Hz y 20 000 Hz. Por debajo hay infrasonidos; por encima, ultrasonidos." }],
      },
    },
    {
      title: "Timbre y armónicos",
      beats: 3,
      tutor: {
        say: ["Un instrumento no emite una sola frecuencia: la fundamental va acompañada de armónicos, múltiplos suyos."],
        doubts: [{ id: "diapason", label: "¿Hay sonidos sin armónicos?", message: "Casi: un diapasón da una onda prácticamente senoidal, un tono puro. Por eso suena «sin color»." }],
      },
    },
    {
      title: "Imita el instrumento",
      done: solved,
      tutor: {
        say: ["Suma a la fundamental los armónicos 2 y 3 en la proporción justa para que tu onda encaje con la discontinua."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Fíjate en la forma: el 2.º armónico inclina las crestas; el 3.º las aplana o las afila." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-29" title="Tono y timbre" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; sonoridad, tono y timbre">Cualidades del sonido</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Sonoridad</strong>: fuerte o débil. Depende de la amplitud, es decir, de la intensidad.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Tono</strong>: agudo o grave. Depende de la frecuencia; más frecuencia, más agudo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Timbre</strong>: distingue la misma nota en dos instrumentos. Depende de la forma de la onda.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ondas que se diferencian en amplitud, frecuencia y forma">
                    {[
                      { y: 60, fn: (u: number) => Math.sin(u), t: "grave y débil", at: 0, c: C.muted },
                      { y: 60, fn: (u: number) => 1.8 * Math.sin(u), t: "fuerte", at: 0, c: C.secant },
                      { y: 160, fn: (u: number) => Math.sin(3 * u), t: "agudo", at: 1, c: C.point },
                      { y: 260, fn: (u: number) => composite(0.6, 0.4, u), t: "otro timbre", at: 2, c: C.curve },
                    ].map((w) =>
                      beat >= w.at ? (
                        <g key={w.t}>
                          <path d={curvePath(w.fn, 0, 4 * Math.PI, (u) => 40 + (u / (4 * Math.PI)) * 320, (v) => w.y - 18 * v)} fill="none" stroke={w.c} strokeWidth={2} />
                          <text x={372} y={w.y + (w.t === "fuerte" ? -24 : 4)} fontSize={12} fill={w.c}>{w.t}</text>
                        </g>
                      ) : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; fₙ = n·f₁">Timbre y armónicos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La nota que oímos es la frecuencia fundamental f₁. Con ella vibran los armónicos:</p>
                    <Formula tex="f_n = n\,f_1" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La onda real es la suma. Como todos los armónicos se repiten dentro de cada período de la fundamental, la suma tiene la frecuencia f₁: el tono no cambia.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Cada instrumento tiene su propio reparto de armónicos: esa receta es su timbre.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fundamental, segundo armónico y su suma">
                    <path d={curvePath((u) => Math.sin(u), 0, 4 * Math.PI, (u) => 40 + (u / (4 * Math.PI)) * 360, (v) => 60 - 26 * v)} fill="none" stroke={C.point} strokeWidth={2} />
                    <text x={404} y={64} fontSize={12} fill={C.point}>f₁</text>
                    {beat >= 1 && (
                      <g>
                        <path d={curvePath((u) => 0.5 * Math.sin(2 * u), 0, 4 * Math.PI, (u) => 40 + (u / (4 * Math.PI)) * 360, (v) => 140 - 26 * v)} fill="none" stroke={C.curve} strokeWidth={2} />
                        <text x={404} y={144} fontSize={12} fill={C.curve}>2f₁</text>
                        <path d={curvePath((u) => composite(0.5, 0, u), 0, 4 * Math.PI, (u) => 40 + (u / (4 * Math.PI)) * 360, (v) => 240 - 26 * v)} fill="none" stroke={C.secant} strokeWidth={2.5} />
                        <text x={404} y={244} fontSize={12} fill={C.secant}>suma</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Imita el instrumento</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La curva discontinua es el perfil de onda de un instrumento. Tu onda tiene ya la fundamental con amplitud 1; añade los armónicos 2 y 3 hasta que encaje.</p>
                <p className="nb-caption">Arrastra los puntos de las dos escalas. Cada una da la amplitud de su armónico respecto a la fundamental.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: sumar armónicos para imitar el perfil de un instrumento">
                  <line x1={X0} y1={Y} x2={X0 + W} y2={Y} stroke={C.muted} />
                  <path d={curvePath((u) => composite(GOAL.a2, GOAL.a3, u), 0, 4 * Math.PI, toX, (v) => Y - K * v)} fill="none" stroke={C.muted} strokeWidth={2} strokeDasharray="5 4" />
                  <path d={curvePath((u) => composite(state.a2, state.a3, u), 0, 4 * Math.PI, toX, (v) => Y - K * v)} fill="none" stroke={color} strokeWidth={2.5} />
                  <Scale x0={180} y={256} width={180} min={0} max={1} step={A_STEP} value={state.a2} label="2.º armónico" unit="" color={C.curve} onChange={change("a2")} />
                  <Scale x0={180} y={292} width={180} min={0} max={1} step={A_STEP} value={state.a3} label="3.º armónico" unit="" color={C.point} onChange={change("a3")} />
                  <text x={X0} y={26} fontSize={12} fill={C.muted}>{`y = sen x + ${num(state.a2)}·sen 2x + ${num(state.a3)}·sen 3x`}</text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
