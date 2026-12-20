"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { curvePath } from "./ondas";

/** Física 2.º Bachillerato · 5 Movimiento ondulatorio · 6. Ondas estacionarias. */

/** Reto: cuerda de 1,2 m fija por los dos extremos; las ondas van a 48 m/s. fₙ = n·v / (2L) = 20·n Hz → tercer armónico a 60 Hz. */
export const LENGTH = 1.2;
export const SPEED = 48;
export const F_MIN = 10;
export const F_MAX = 100;
export const F_STEP = 10;

type State = { f: number; checked: boolean };
const INITIAL: State = { f: F_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.f === "number" && Number.isInteger(s.f / F_STEP) && s.f >= F_MIN && s.f <= F_MAX;
  return { f: ok ? (s.f as number) : F_MIN, checked: s.checked === true };
};

/** Número del armónico que excita f, o 0 si no hay resonancia. */
export const harmonic = (f: number) => (f % 20 === 0 ? f / 20 : 0);

export function checkHarmonic(f: number) {
  const n = harmonic(f);
  if (n === 3)
    return { ok: true, message: "Conseguido: f₃ = 3·v / (2L) = 3 · 48 / 2,4 = 60 Hz. Caben tres vientres y cuatro nodos, contando los extremos; λ = 2L/3 = 0,8 m." };
  if (n === 0) return { ok: false, message: `A ${f} Hz no hay resonancia: no cabe un número entero de medias longitudes de onda en la cuerda.` };
  return { ok: false, message: `A ${f} Hz se forma el armónico ${n}, con ${n} vientre${n > 1 ? "s" : ""}. Buscas el tercero.` };
}

/** Cuerda del reto entre x = 60 y 420. */
const XA = 60;
const XB = 420;
const Y = 140;

export default function L27Estacionarias() {
  const [state, setState] = useNotebookState("fis2b-27", INITIAL, validate);
  const result = state.checked ? checkHarmonic(state.f) : null;
  const solved = result?.ok === true;
  const n = harmonic(state.f);
  const amp = n ? 50 : 4;
  const k = n || state.f / 20;
  const toX = (u: number) => XA + u * (XB - XA);
  const color = solved ? C.tangent : C.secant;

  const pages: NotebookPage[] = [
    {
      title: "Ondas estacionarias",
      beats: 3,
      tutor: {
        say: ["Cuando una onda se refleja en el extremo de una cuerda, la que va y la que vuelve interfieren."],
        doubts: [{ id: "energia", label: "¿Transporta energía?", message: "No de un extremo a otro: la energía queda atrapada entre los nodos. Por eso se llama estacionaria." }],
      },
    },
    {
      title: "Armónicos de una cuerda",
      beats: 2,
      tutor: {
        say: ["Con los dos extremos fijos, solo caben algunas longitudes de onda: las que dejan un nodo en cada extremo."],
        doubts: [{ id: "guitarra", label: "¿Por eso suena así una guitarra?", message: "Sí: la cuerda vibra a la vez en el fundamental y en varios armónicos. Al pisar un traste se acorta L y suben todas las frecuencias." }],
      },
    },
    {
      title: "Tercer armónico",
      done: solved,
      tutor: {
        say: ["Ajusta la frecuencia del vibrador hasta que la cuerda vibre en su tercer armónico."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "fₙ = n·v / (2L) con v = 48 m/s y L = 1,2 m." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-27" title="Ondas estacionarias" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; nodos y vientres">Ondas estacionarias</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dos ondas iguales que viajan en sentidos opuestos se superponen:</p>
                    <Formula tex="y = 2A\sin(kx)\cos(\omega t)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada punto oscila con una amplitud 2A·sen(kx) que depende de su posición. Los <strong>nodos</strong> no se mueven; los <strong>vientres</strong> oscilan al máximo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Dos nodos consecutivos están a λ/2.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Onda estacionaria con nodos y vientres">
                    <path d={curvePath((u) => Math.sin(2 * Math.PI * u), 0, 1, (u) => 60 + u * 360, (v) => 160 - 70 * v)} fill="none" stroke={C.secant} strokeWidth={2.5} />
                    <path d={curvePath((u) => -Math.sin(2 * Math.PI * u), 0, 1, (u) => 60 + u * 360, (v) => 160 - 70 * v)} fill="none" stroke={C.secant} strokeWidth={1.5} strokeDasharray="5 4" />
                    {beat >= 1 && [60, 240, 420].map((x) => <circle key={x} cx={x} cy={160} r={6} fill={C.curve} />)}
                    {beat >= 1 && <text x={240} y={190} textAnchor="middle" fontSize={11} fill={C.curve}>nodo</text>}
                    {beat >= 1 && <text x={150} y={78} textAnchor="middle" fontSize={11} fill={C.secant}>vientre</text>}
                    {beat >= 2 && <line x1={60} y1={270} x2={240} y2={270} stroke={C.point} strokeWidth={2} />}
                    {beat >= 2 && <text x={150} y={290} textAnchor="middle" fontSize={12} fill={C.point}>λ/2</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; fₙ = n·v / (2L)">Armónicos de una cuerda</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En una cuerda de longitud L fija por los dos extremos caben n medias longitudes de onda:</p>
                    <Formula tex="L = n\,\dfrac{\lambda_n}{2} \;\Rightarrow\; f_n = \dfrac{n\,v}{2L}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>n = 1 es el modo fundamental; los demás son sus armónicos, múltiplos de él.</p>
                    <Note tone="blue">La velocidad en la cuerda depende de su tensión y de su masa por unidad de longitud.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Primeros tres armónicos de una cuerda">
                    {[1, 2, 3].map((m) => {
                      const y = 60 + (m - 1) * 90;
                      if (m > 1 && beat < 1) return null;
                      return (
                        <g key={m}>
                          <path d={curvePath((u) => Math.sin(m * Math.PI * u), 0, 1, (u) => 80 + u * 320, (v) => y - 30 * v)} fill="none" stroke={C.secant} strokeWidth={2} />
                          <path d={curvePath((u) => -Math.sin(m * Math.PI * u), 0, 1, (u) => 80 + u * 320, (v) => y - 30 * v)} fill="none" stroke={C.secant} strokeWidth={1.2} strokeDasharray="4 3" />
                          <text x={420} y={y + 4} fontSize={12} fill={C.ink}>{`n = ${m}`}</text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Tercer armónico</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una cuerda de 1,2 m está fija por los dos extremos y las ondas viajan por ella a 48 m/s. Ajusta la frecuencia del vibrador para que vibre en su tercer armónico.</p>
                <p className="nb-caption">Arrastra el punto de la escala de frecuencia.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: frecuencia del tercer armónico">
                  <rect x={XA - 30} y={Y - 20} width={24} height={40} fill={`${C.muted}44`} stroke={C.ink} />
                  <text x={XA - 18} y={Y + 38} textAnchor="middle" fontSize={10} fill={C.muted}>vibrador</text>
                  <line x1={XB} y1={Y - 40} x2={XB} y2={Y + 40} stroke={C.ink} strokeWidth={4} />
                  <path d={curvePath((u) => Math.sin(k * Math.PI * u), 0, 1, toX, (v) => Y - amp * v, 300)} fill="none" stroke={color} strokeWidth={2.5} />
                  <path d={curvePath((u) => -Math.sin(k * Math.PI * u), 0, 1, toX, (v) => Y - amp * v, 300)} fill="none" stroke={color} strokeWidth={1.2} strokeDasharray="5 4" />
                  {n > 0 && Array.from({ length: n + 1 }, (_, i) => <circle key={i} cx={toX(i / n)} cy={Y} r={4} fill={C.curve} />)}
                  <text x={460} y={24} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>{n ? `armónico ${n}` : "sin resonancia"}</text>
                  <line x1={XA} y1={230} x2={XB} y2={230} stroke={C.muted} />
                  <text x={(XA + XB) / 2} y={248} textAnchor="middle" fontSize={11} fill={C.muted}>1,2 m</text>
                  <Scale x0={180} y={290} width={180} min={F_MIN} max={F_MAX} step={F_STEP} value={state.f} label="frecuencia" unit="Hz" color={C.point} onChange={(v) => setState((s) => (s.f === v ? s : { f: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
