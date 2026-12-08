"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Battery, Lamp, Wire } from "../fq3/circuito";
import { plainRelation } from "../format";

/** Tecnología 1.º ESO · 06 Iniciación a la electricidad · 5. Circuitos en serie y en paralelo. */

/** Reto: guirnalda con una pila de 4,5 V y lámparas de 1,5 V. En serie, cada lámpara recibe 4,5 ÷ n;
 *  en paralelo, los 4,5 V enteros. Lucen bien en serie con n = 3. */
export const PILE = 4.5;
export const RATED = 1.5;
export type Mode = "serie" | "paralelo";

type State = { mode: Mode; n: number; checked: boolean };
const INITIAL: State = { mode: "paralelo", n: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    mode: s.mode === "serie" || s.mode === "paralelo" ? s.mode : "paralelo",
    n: typeof s.n === "number" && Number.isInteger(s.n) && s.n >= 1 && s.n <= 6 ? s.n : 2,
    checked: s.checked === true,
  };
};

export const lampVoltage = (mode: Mode, n: number) => Math.round(((mode === "serie" ? PILE / n : PILE) * 1000)) / 1000;

export function checkGarland(mode: Mode, n: number) {
  const v = lampVoltage(mode, n);
  if (mode === "paralelo") return { ok: false, message: "En paralelo cada lámpara recibe los 4,5 V de la pila, el triple de lo que aguanta: se funden." };
  if (v === RATED) return { ok: true, message: `Conseguido: en serie, 4,5 ÷ ${n} = 1,5 V por lámpara, justo su tensión. Lucen bien.` };
  if (v > RATED) return { ok: false, message: `En serie con ${n === 1 ? "una lámpara" : `${n} lámparas`}, cada una recibe 4,5 ÷ ${n} ${plainRelation(v, 2)} V, más de 1,5: se funden.` };
  return { ok: false, message: `En serie con ${n} lámparas, cada una recibe 4,5 ÷ ${n} ${plainRelation(v, 2)} V, menos de 1,5: lucen débiles.` };
}

/** Grieta roja sobre una lámpara fundida. */
function Crack({ x, y }: { x: number; y: number }) {
  return <path d={`M${x - 6},${y - 18} l4,6 l-4,4 l5,5`} fill="none" stroke={C.derivative} strokeWidth={1.6} />;
}

/** Circuito pequeño de dos lámparas, en serie o en paralelo, con la esquina superior izquierda en (x0, y0).
 *  `out` funde la segunda lámpara. */
function Pair({ x0, y0, mode, out = false }: { x0: number; y0: number; mode: Mode; out?: boolean }) {
  const serieGlow = out ? 0 : 0.45;
  if (mode === "serie")
    return (
      <g>
        <Wire points={[[x0, y0 + 60], [x0, y0], [x0 + 170, y0], [x0 + 170, y0 + 120], [x0, y0 + 120], [x0, y0 + 60]]} />
        <Battery x={x0} y={y0 + 60} />
        <Lamp x={x0 + 60} y={y0} glow={serieGlow} />
        <Lamp x={x0 + 115} y={y0} glow={serieGlow} />
        {out && <Crack x={x0 + 115} y={y0} />}
      </g>
    );
  return (
    <g>
      <Wire points={[[x0, y0 + 60], [x0, y0], [x0 + 170, y0]]} />
      <Wire points={[[x0 + 170, y0 + 120], [x0, y0 + 120], [x0, y0 + 60]]} />
      <Wire points={[[x0 + 80, y0], [x0 + 80, y0 + 120]]} />
      <Wire points={[[x0 + 170, y0], [x0 + 170, y0 + 120]]} />
      <Battery x={x0} y={y0 + 60} />
      <Lamp x={x0 + 80} y={y0 + 60} glow={0.9} />
      <Lamp x={x0 + 170} y={y0 + 60} glow={out ? 0 : 0.9} />
      {out && <Crack x={x0 + 170} y={y0 + 60} />}
    </g>
  );
}

/** Dibujo del reto. */
const TOP = 80;
const BOT = 240;
const X0 = 50;
const X1 = 430;

export default function L42SerieParalelo() {
  const [state, setState] = useNotebookState("tec1-42", INITIAL, validate);
  const result = state.checked ? checkGarland(state.mode, state.n) : null;
  const solved = result?.ok === true;
  const v = lampVoltage(state.mode, state.n);
  const blown = v > RATED;
  const xs = Array.from({ length: state.n }, (_, k) => 110 + ((k + 0.5) * (X1 - 130)) / state.n);
  const toggle = () => setState((s) => ({ ...s, mode: s.mode === "serie" ? "paralelo" : "serie", checked: false }));
  const lampY = state.mode === "serie" ? TOP : (TOP + BOT) / 2;

  const pages: NotebookPage[] = [
    {
      title: "Un camino o varios",
      beats: 2,
      tutor: {
        say: ["Con dos receptores hay dos formas de conectarlos: uno tras otro o cada uno en su rama."],
        doubts: [{ id: "casa", label: "¿Cómo están las luces de casa?", message: "En paralelo: cada aparato recibe los 230 V y funciona aunque otro se estropee." }],
      },
    },
    {
      title: "Si una lámpara se funde",
      beats: 2,
      tutor: {
        say: ["Quitar una lámpara es la mejor prueba para saber cómo está montado un circuito."],
        doubts: [{ id: "pila", label: "¿Qué montaje gasta antes la pila?", message: "El paralelo: cada rama toma su corriente y la pila alimenta varias a la vez." }],
      },
    },
    {
      title: "Guirnalda de 4,5 V",
      done: solved,
      tutor: {
        say: ["Elige el montaje y el número de lámparas de la guirnalda."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "En serie, la tensión de la pila se reparte entre las lámparas. ¿Entre cuántas hay que repartir 4,5 V para que toquen a 1,5?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-42" title="Circuitos en serie y en paralelo" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · uno tras otro o cada uno en su rama">Un camino o varios</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En serie, los receptores van uno a continuación del otro: la corriente tiene un único camino. La tensión de la pila se reparte entre ellos y lucen menos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En paralelo, cada receptor está en su propia rama: hay varios caminos. Cada uno recibe la tensión entera de la pila.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos lámparas en serie y dos lámparas en paralelo">
                    <Pair x0={40} y0={90} mode="serie" />
                    <text x={125} y={250} textAnchor="middle" fontSize={12} fill={C.curve}>
                      serie: 2,25 V cada una
                    </text>
                    {beat >= 1 && <Pair x0={270} y0={90} mode="paralelo" />}
                    {beat >= 1 && (
                      <text x={355} y={250} textAnchor="middle" fontSize={12} fill={C.tangent}>
                        paralelo: 4,5 V cada una
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · quitar una y mirar la otra">Si una lámpara se funde</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En serie, si una lámpara se funde, el único camino queda cortado y se apagan todas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En paralelo, solo se apaga la que falla; las demás ramas siguen cerradas.</p>
                    <Note tone="blue">Por eso las instalaciones de una casa van en paralelo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Al quitar una lámpara, en serie se apagan todas y en paralelo sigue la otra">
                    <Pair x0={40} y0={90} mode="serie" out />
                    <text x={125} y={250} textAnchor="middle" fontSize={12} fill={C.derivative}>
                      serie: se apagan todas
                    </text>
                    {beat >= 1 && <Pair x0={270} y0={90} mode="paralelo" out />}
                    {beat >= 1 && (
                      <text x={355} y={250} textAnchor="middle" fontSize={12} fill={C.tangent}>
                        paralelo: la otra sigue
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Guirnalda de 4,5 V</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Tienes una pila de 4,5 V y lámparas pequeñas de 1,5 V. Monta una guirnalda en la que todas luzcan bien: ni débiles ni fundidas.</p>
                <p className="nb-caption">Pulsa el recuadro del montaje para cambiarlo y arrastra el punto de la escala.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: guirnalda de lámparas en serie o en paralelo">
                  <Wire points={[[X0, 160], [X0, TOP], [X1, TOP], [X1, BOT], [X0, BOT], [X0, 160]]} />
                  {state.mode === "paralelo" && xs.map((x) => <Wire key={x} points={[[x, TOP], [x, BOT]]} />)}
                  <Battery x={X0} y={160} label="4,5 V" />
                  {xs.map((x) => (
                    <g key={x}>
                      <Lamp x={x} y={lampY} glow={blown ? 0 : Math.min(1, v / RATED) * 0.9} />
                      {blown && <Crack x={x} y={lampY} />}
                    </g>
                  ))}
                  <text x={240} y={state.mode === "serie" ? 120 : 270} textAnchor="middle" fontSize={12} fill={blown ? C.derivative : solved ? C.tangent : C.ink}>
                    {`tensión en cada lámpara ${plainRelation(v, 2)} V${blown ? " · fundidas" : ""}`}
                  </text>
                  <g role="button" tabIndex={0} aria-label={`montaje: ${state.mode}`} onClick={toggle} onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggle();
                    }
                  }} style={{ cursor: "pointer" }}>
                    <rect x={330} y={22} width={130} height={30} rx={6} fill={`${C.point}18`} stroke={C.point} />
                    <text x={395} y={42} textAnchor="middle" fontSize={13} fill={C.point}>
                      {`montaje: ${state.mode}`}
                    </text>
                  </g>
                  <Scale x0={150} y={296} width={200} min={1} max={6} step={1} value={state.n} label="lámparas" unit="" color={C.secant} onChange={(n) => setState((s) => (s.n === n ? s : { ...s, n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
