"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { GM_EARTH, miles, period } from "./gravedad";

/** Física 2.º Bachillerato · 1 Campo gravitatorio · 4. Momento angular y leyes de Kepler. */

/** Reto (G·M = 4 · 10¹⁴ m³/s²): un satélite geoestacionario tarda lo mismo que la Tierra en girar, unas 24 h.
 *  T = 2π·√(r³ / G·M): a 42 000 km del centro, T ≈ 23,8 h (a 40 000 km, 22,1 h; a 44 000 km, 25,5 h). */
export const R_MIN = 10000;
export const R_MAX = 50000;
export const R_STEP = 2000;

type State = { r: number; checked: boolean };
const INITIAL: State = { r: R_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.r === "number" && Number.isInteger(s.r / R_STEP) && s.r >= R_MIN && s.r <= R_MAX;
  return { r: ok ? (s.r as number) : R_MIN, checked: s.checked === true };
};

/** Periodo de la órbita circular a r km del centro, en horas. */
export const hours = (rKm: number) => period(rKm * 1000, GM_EARTH) / 3600;

export function checkGeo(r: number) {
  const h = hours(r);
  if (Math.round(h) === 24)
    return { ok: true, message: `Conseguido: a ${miles(r)} km del centro, T = 2π·√(r³ / G·M) ≈ 23,8 h, prácticamente un día. El satélite gira al ritmo de la Tierra y se queda siempre sobre el mismo punto del ecuador.` };
  return { ok: false, message: `A ${miles(r)} km el satélite tarda unas ${num(h, 1)} h: ${h < 24 ? "da la vuelta antes que la Tierra, súbelo" : "se queda atrás, bájalo"}.` };
}

/** Dibujo del reto: Tierra en (200, 150), 1 px = 400 km. */
const E = { x: 200, y: 150 };
const S = 400;

export default function L04MomentoAngular() {
  const [state, setState] = useNotebookState("fis2b-04", INITIAL, validate);
  const result = state.checked ? checkGeo(state.r) : null;
  const solved = result?.ok === true;
  const h = hours(state.r);
  const ro = state.r / S;

  const pages: NotebookPage[] = [
    {
      title: "Momento angular",
      beats: 3,
      tutor: {
        say: ["El momento angular mide cuánto «gira» un cuerpo respecto a un punto. Con fuerzas centrales no cambia."],
        doubts: [{ id: "central", label: "¿Qué es una fuerza central?", message: "Una que siempre apunta hacia un mismo punto, como la gravedad del Sol sobre un planeta. Su momento respecto a ese punto es cero." }],
      },
    },
    {
      title: "Las leyes de Kepler, desde Newton",
      beats: 3,
      tutor: {
        say: ["Kepler encontró sus tres leyes mirando datos. Con la gravitación y el momento angular se deducen las tres."],
        doubts: [{ id: "masa", label: "¿La tercera ley depende del planeta?", message: "No: la constante 4π² / G·M solo depende del astro central. Vale igual para todos los planetas del Sol, o para todos los satélites de la Tierra." }],
      },
    },
    {
      title: "Órbita geoestacionaria",
      done: solved,
      tutor: {
        say: ["Sube o baja el satélite hasta que tarde un día en dar la vuelta."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "T² = 4π²·r³ / G·M. Con T = 86 400 s y G·M = 4 · 10¹⁴, r³ ≈ 7,6 · 10²² m³." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-04" title="Momento angular y leyes de Kepler" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; L = r × m·v">Momento angular</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El momento angular respecto a un punto O es el producto vectorial del vector de posición por el momento lineal.</p>
                    <Formula tex="\vec L = \vec r \times m\,\vec v" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La gravedad del Sol apunta siempre hacia el Sol: es paralela a r y su momento es nulo. Por eso L se conserva.</p>
                    <Formula tex="\dfrac{d\vec L}{dt} = \vec r \times \vec F = 0" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si L no cambia de dirección, la órbita está en un plano. Si no cambia de módulo, en perihelio y afelio se cumple:</p>
                    <Formula tex="r_p\,v_p = r_a\,v_a" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Planeta en órbita elíptica con su posición y su velocidad">
                    <ellipse cx={240} cy={160} rx={190} ry={120} fill="none" stroke={C.muted} strokeDasharray="5 5" />
                    <circle cx={93} cy={160} r={16} fill={`${C.secant}55`} stroke={C.secant} strokeWidth={2} />
                    <text x={93} y={192} textAnchor="middle" fontSize={12} fill={C.secant}>Sol</text>
                    <circle cx={290} cy={42} r={7} fill={C.curve} />
                    <line x1={93} y1={160} x2={290} y2={42} stroke={C.ink} strokeWidth={1.5} />
                    <text x={180} y={92} fontSize={13} fill={C.ink}>r</text>
                    <Arrow x1={290} y1={42} x2={370} y2={60} color={C.tangent} label="v" width={2.5} />
                    {beat >= 1 && <Arrow x1={290} y1={42} x2={232} y2={77} color={C.derivative} label="F" labelSide="left" width={2.5} />}
                    {beat >= 2 && <circle cx={50} cy={160} r={6} fill={C.point} />}
                    {beat >= 2 && <circle cx={430} cy={160} r={6} fill={C.point} />}
                    {beat >= 2 && <text x={50} y={186} textAnchor="middle" fontSize={11} fill={C.point}>perihelio</text>}
                    {beat >= 2 && <text x={430} y={186} textAnchor="middle" fontSize={11} fill={C.point}>afelio</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; T² = 4π²·r³ / (G·M)">Las leyes de Kepler, desde Newton</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>1.ª</strong> Los planetas describen elipses con el Sol en un foco: es la trayectoria de una fuerza que baja con 1 / r².</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>2.ª</strong> El radio barre áreas iguales en tiempos iguales. La velocidad areolar es L / 2m, constante.</p>
                    <Formula tex="\dfrac{dA}{dt} = \dfrac{L}{2m}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>3.ª</strong> En una órbita circular, la gravedad hace de fuerza centrípeta y v = 2πr / T:</p>
                    <Formula tex="G\,\dfrac{M m}{r^2} = m\,\dfrac{4\pi^2 r}{T^2} \;\Rightarrow\; T^2 = \dfrac{4\pi^2}{G M}\,r^3" />
                    <Note tone="blue">Para órbitas elípticas, r se cambia por el semieje mayor a.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Áreas iguales barridas cerca y lejos del Sol">
                    <ellipse cx={240} cy={160} rx={190} ry={120} fill="none" stroke={C.muted} strokeDasharray="5 5" />
                    <circle cx={93} cy={160} r={12} fill={`${C.secant}55`} stroke={C.secant} strokeWidth={2} />
                    {beat >= 1 && <path d="M93,160 L50,160 A190,120 0 0,1 72,90 Z" fill={`${C.curve}44`} stroke={C.curve} />}
                    {beat >= 1 && <path d="M93,160 L430,160 A190,120 0 0,0 429,149 Z" fill={`${C.curve}44`} stroke={C.curve} />}
                    {beat >= 1 && <text x={70} y={92} fontSize={11} fill={C.curve}>corto y ancho</text>}
                    {beat >= 1 && <text x={420} y={138} textAnchor="end" fontSize={11} fill={C.curve}>largo y estrecho</text>}
                    {beat >= 2 && <text x={240} y={300} textAnchor="middle" fontSize={13} fill={C.point}>más lejos, más tarda: T² ∝ r³</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Órbita geoestacionaria</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un satélite de comunicaciones tiene que quedarse siempre sobre el mismo punto del ecuador: debe tardar un día en dar la vuelta. Colócalo a la distancia justa del centro de la Tierra (G·M = 4 · 10¹⁴ m³/s²).</p>
                <p className="nb-caption">Arrastra el punto de la escala. El rótulo da el periodo de la órbita.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: radio de la órbita de un satélite geoestacionario">
                  <circle cx={E.x} cy={E.y} r={ro} fill="none" stroke={solved ? C.tangent : C.derivative} strokeWidth={2} />
                  <circle cx={E.x} cy={E.y} r={6400 / S} fill={`${C.curve}55`} stroke={C.curve} strokeWidth={2} />
                  <line x1={E.x} y1={E.y} x2={E.x + ro} y2={E.y} stroke={C.muted} strokeDasharray="4 4" />
                  <circle cx={E.x + ro} cy={E.y} r={6} fill={solved ? C.tangent : C.point} />
                  <text x={460} y={24} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>
                    {`T ${plainRelation(h, 1)} h`}
                  </text>
                  <text x={460} y={44} textAnchor="end" fontSize={12} fill={C.muted}>
                    la Tierra gira en 24 h
                  </text>
                  <Scale x0={180} y={300} width={180} min={R_MIN} max={R_MAX} step={R_STEP} value={state.r} label="radio de la órbita" unit="km" color={C.point} onChange={(v) => setState((s) => (s.r === v ? s : { r: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
