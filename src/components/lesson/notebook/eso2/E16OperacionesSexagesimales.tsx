"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";

const COLS = [110, 240, 370];
const CW = 120;

/**
 * Tabla de unidades sexagesimales. En cada casilla, el número y, debajo, su
 * dibujo: cada cuadradito naranja es un grupo de 60 de esa unidad (listo para
 * cambiarse por 1 de la unidad mayor) y la barra azul, lo que queda (de 0 a 60).
 * Las flechas de encima marcan los cambios de unidad.
 */
function SexaTable({
  units,
  values,
  y = 70,
  sub,
  tone = C.ink,
  arrows = [],
}: {
  units: string[];
  values: number[];
  y?: number;
  /** Lo que se resta, escrito bajo cada casilla. */
  sub?: number[];
  tone?: string;
  arrows?: { from: number; to: number; label: string }[];
}) {
  return (
    <g>
      {units.map((u, i) => {
        const v = values[i]!;
        const groups = i > 0 ? Math.floor(v / 60) : 0;
        const rest = i > 0 ? v % 60 : 0;
        const x = COLS[i]! - CW / 2;
        return (
          <g key={u}>
            <rect x={x} y={y} width={CW - 4} height={28} fill="#264e8210" />
            <text x={COLS[i]! - 2} y={y + 20} textAnchor="middle" fontSize={15} fill={C.muted}>
              {u}
            </text>
            <rect x={x} y={y + 32} width={CW - 4} height={124} fill="#fffef7" stroke="#264e8233" />
            <text x={COLS[i]! - 2} y={y + 66} textAnchor="middle" fontSize={28} fill={i > 0 && v >= 60 ? C.secant : tone}>
              {v}
            </text>
            {Array.from({ length: groups }, (_, k) => (
              <rect key={k} x={COLS[i]! - 2 - 43 + (k % 5) * 18} y={y + 80 + Math.floor(k / 5) * 18} width={14} height={14} fill={`${C.secant}88`} stroke={C.secant} />
            ))}
            {i > 0 && (
              <>
                <rect x={COLS[i]! - 2 - 45} y={y + 124} width={90} height={14} fill="none" stroke={C.curve} />
                <rect x={COLS[i]! - 2 - 45} y={y + 124} width={(rest / 60) * 90} height={14} fill={`${C.curve}66`} />
              </>
            )}
            {sub && (
              <text x={COLS[i]! - 2} y={y + 186} textAnchor="middle" fontSize={22} fill={C.muted}>
                − {sub[i]}
              </text>
            )}
          </g>
        );
      })}
      {arrows.map((ar) => {
        const a = COLS[ar.from]! - 2,
          b = COLS[ar.to]! - 2;
        const dir = Math.sign(b - a);
        return (
          <g key={ar.label}>
            <path d={`M${a},${y - 4} Q${(a + b) / 2},${y - 36} ${b},${y - 4}`} fill="none" stroke={C.secant} strokeWidth={2} />
            <path d={`M${b},${y - 4} l${-9 * dir},-5 l${2 * dir},9 z`} fill={C.secant} />
            <text x={(a + b) / 2} y={y - 26} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.secant}>
              {ar.label}
            </text>
          </g>
        );
      })}
    </g>
  );
}

type Time = { h: number; m: number };
type State = { a: Time; top: Time; res: Time | null; checked: boolean };
const INITIAL: State = { a: { h: 3, m: 90 }, top: { h: 8, m: 5 }, res: null, checked: false };
const time = (v: unknown, d: Time): Time => {
  const t = (v ?? {}) as Partial<Time>;
  return { h: Math.round(num(t.h, d.h, 0, 9)), m: Math.round(num(t.m, d.m, 0, 300)) };
};
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: time(s.a, INITIAL.a), top: time(s.top, INITIAL.top), res: s.res ? time(s.res, { h: 0, m: 0 }) : null, checked: s.checked === true };
};
const SUB = { h: 5, m: 10 };

/** Reto: 2 h 50 min + 1 h 40 min en forma correcta, y 8 h 5 min − 5 h 10 min pidiendo una hora. */
export function checkTimes(a: Time, res: Time | null) {
  if (a.m >= 60) return { ok: false, message: `Arriba hay ${a.m} min: con 60 o más minutos, se cambian 60 por 1 h.` };
  if (a.h * 60 + a.m !== 270) return { ok: false, message: "Arriba no suma 2 h 50 min + 1 h 40 min." };
  if (!res) return { ok: false, message: "Falta hacer la resta de abajo." };
  if (res.m >= 60) return { ok: false, message: `Abajo quedan ${res.m} min: has roto más horas de las necesarias. Basta con una; empieza la resta otra vez.` };
  if (res.h !== 2 || res.m !== 55) return { ok: false, message: "La resta de abajo no da 8 h 5 min − 5 h 10 min. Empieza la resta otra vez." };
  return { ok: true, message: "Conseguido: 4 h 30 min y 2 h 55 min. Al sumar, 60 min suben a 1 h; al restar, 1 h baja a 60 min." };
}

function Bars({ x, y, t, color }: { x: number; y: number; t: Time; color: string }) {
  return (
    <g>
      {Array.from({ length: t.h }, (_, i) => (
        <rect key={i} x={x + i * 18} y={y} width={14} height={60} fill={`${color}66`} stroke={color} />
      ))}
      <rect x={x + t.h * 18 + 10} y={y + 40} width={Math.min(t.m, 150) * 1.3} height={20} fill={t.m >= 60 ? `${C.derivative}55` : `${color}33`} stroke={t.m >= 60 ? C.derivative : color} />
      <line x1={x + t.h * 18 + 10 + 78} x2={x + t.h * 18 + 10 + 78} y1={y + 34} y2={y + 66} stroke={C.muted} strokeDasharray="3 3" />
    </g>
  );
}

export default function E16OperacionesSexagesimales() {
  const [state, setState] = useNotebookState("n2e-16", INITIAL, validate);
  const [warn, setWarn] = useState<string | null>(null);
  const result = state.checked ? checkTimes(state.a, state.res) : null;

  const pages: NotebookPage[] = [
    {
      title: "Sumar",
      beats: 3,
      tutor: { say: ["Se suma unidad con unidad. Cada 60 de una unidad sube como 1 a la siguiente."], doubts: [{ id: "orden", label: "¿Por dónde empiezo?", message: "Por los segundos: lo que se lleva sube a los minutos, y de ahí a las horas." }] },
    },
    {
      title: "Restar",
      beats: 3,
      tutor: { say: ["Si arriba hay menos, se pide 1 a la unidad de la izquierda, que baja como 60."], doubts: [{ id: "diez", label: "¿Como con naturales?", message: "Igual, pero lo que se pide vale 60, no 10." }] },
    },
    {
      title: "Multiplicar",
      beats: 2,
      tutor: { say: ["Se multiplica cada unidad y después se pasa a forma correcta."], doubts: [{ id: "uso", label: "¿Para qué sirve?", message: "Para repetir una duración: montar 50 lavavajillas, uno cada 5 min 13 s." }] },
    },
    {
      title: "Dividir",
      beats: 3,
      tutor: { say: ["Se divide la unidad mayor; el resto se pasa a la siguiente multiplicando por 60."], doubts: [{ id: "resto", label: "¿Y el último resto?", message: "Se deja indicado o se sigue con decimales de segundo." }] },
    },
    {
      title: "Llevar y pedir",
      done: result?.ok === true,
      tutor: { say: ["Arriba, pon la suma en forma correcta. Abajo, haz la resta pidiendo una hora si hace falta."], doubts: [{ id: "pista", label: "Dame una pista", message: "90 min = 1 h 30 min. Y para quitar 10 min a 5 min, rompe una de las 8 h." }] },
    },
  ];

  return (
    <Notebook lessonId="n2e-16" title="Operaciones sexagesimales" level="2.º de ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const T = ["h", "min", "s"];
          const vals = [
            [3, 69, 80],
            [3, 70, 20],
            [4, 10, 20],
          ][Math.min(beat, 2)]!;
          const arrows = beat === 1 ? [{ from: 2, to: 1, label: "60 s → 1 min" }] : beat >= 2 ? [{ from: 1, to: 0, label: "60 min → 1 h" }] : [];
          return (
            <>
              <PageHeading eyebrow="Explicar · llevar de 60 en 60">Sumar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Ida: 2 h 12 min 34 s. Vuelta: 1 h 57 min 46 s.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Unidad con unidad: 3 h 69 min 80 s. Dos casillas pasan de 60.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>80 s = 1 min 20 s: sube 1 min y quedan 70 min.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>70 min = 1 h 10 min: sube 1 h.</p>
                    <Formula tex="4 \text{ h } 10 \text{ min } 20 \text{ s}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={`Tabla de horas, minutos y segundos: ${vals[0]} h ${vals[1]} min ${vals[2]} s`}>
                    <SexaTable units={T} values={vals} tone={beat >= 2 ? C.tangent : C.ink} arrows={arrows} />
                  </svg>
                  <p className="nb-caption">Cada cuadradito naranja es un grupo de 60; la barra azul, lo que queda.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          const T = ["h", "min", "s"];
          const vals = [
            [19, 8, 15],
            [18, 67, 75],
            [0, 11, 30],
          ][Math.min(beat, 2)]!;
          return (
            <>
              <PageHeading eyebrow="Explicar · pedir 60">Restar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Una ambulancia recibe el aviso a las 18 h 56 min 45 s y llega a las 19 h 8 min 15 s. ¿Cuánto tarda?</p>
                  <Reveal at={0} beat={beat}>
                    <p>15 s no llegan para quitar 45 s, ni 8 min para quitar 56 min.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se pide 1 min, que baja como 60 s, y 1 h, que baja como 60 min: 18 h 67 min 75 s.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="18\text{ h }67\text{ min }75\text{ s} - 18\text{ h }56\text{ min }45\text{ s} = 11\text{ min }30\text{ s}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={`Tabla de horas, minutos y segundos: ${vals[0]} h ${vals[1]} min ${vals[2]} s`}>
                    <SexaTable
                      units={T}
                      values={vals}
                      sub={beat < 2 ? [18, 56, 45] : undefined}
                      tone={beat >= 2 ? C.tangent : C.ink}
                      arrows={
                        beat === 1
                          ? [
                              { from: 0, to: 1, label: "1 h → 60 min" },
                              { from: 1, to: 2, label: "1 min → 60 s" },
                            ]
                          : []
                      }
                    />
                  </svg>
                  <p className="nb-caption">{beat >= 2 ? "Resultado: 0 h 11 min 30 s." : "Abajo, lo que hay que quitar en cada casilla."}</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const T = ["h", "min", "s"];
          const vals = [
            [0, 250, 650],
            [0, 260, 50],
            [4, 20, 50],
          ][Math.min(beat, 2)]!;
          const arrows = beat === 1 ? [{ from: 2, to: 1, label: "10 grupos → 10 min" }] : beat >= 2 ? [{ from: 1, to: 0, label: "4 grupos → 4 h" }] : [];
          return (
            <>
              <PageHeading eyebrow="Explicar · repetir una duración">Multiplicar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Una fábrica monta un lavavajillas cada 5 min 13 s. ¿Cuánto tarda en montar 50?</p>
                  <Reveal at={0} beat={beat}>
                    <p>Cada unidad por 50: 250 min 650 s.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>650 s = 10 min 50 s: suben 10 min y quedan 260 min.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>260 min = 4 h 20 min.</p>
                    <Formula tex="(5 \text{ min } 13 \text{ s}) \cdot 50 = 4 \text{ h } 20 \text{ min } 50 \text{ s}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={`Tabla de horas, minutos y segundos: ${vals[0]} h ${vals[1]} min ${vals[2]} s`}>
                    <SexaTable units={T} values={vals} tone={beat >= 2 ? C.tangent : C.ink} arrows={arrows} />
                  </svg>
                  <p className="nb-caption">Cada cuadradito naranja es un grupo de 60; la barra azul, lo que queda.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 3) {
          // Rotonda de 360° partida en 7 sectores iguales; el rótulo del sector crece con cada resto.
          const cx = 240,
            cy = 160,
            r = 110;
          const ang = (k: number) => -Math.PI / 2 + (k * 2 * Math.PI) / 7;
          const r2 = (v: number) => Math.round(v * 100) / 100;
          const label = ["51°", "51° 25′", "51° 25′ 42″"][Math.min(beat, 2)]!;
          const mid = ang(0.5);
          return (
            <>
              <PageHeading eyebrow="Explicar · el resto baja">Dividir</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Una rotonda de 360° en 7 sectores iguales.</p>
                  <Reveal at={0} beat={beat}>
                    <p>360 : 7 = 51°, resto 3°.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>3° = 180′; 180 : 7 = 25′, resto 5′.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>5′ = 300″; 300 : 7 = 42″, resto 6″.</p>
                    <Formula tex="360^\circ : 7 = 51^\circ\, 25'\, 42''" />
                    <Note tone="blue">Sobran 6″: el último resto se deja indicado.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={`Círculo partido en 7 sectores de ${label}`}>
                    <path
                      d={`M${cx},${cy} L${r2(cx + r * Math.cos(ang(0)))},${r2(cy + r * Math.sin(ang(0)))} A${r},${r} 0 0 1 ${r2(cx + r * Math.cos(ang(1)))},${r2(cy + r * Math.sin(ang(1)))} Z`}
                      fill={`${C.curve}33`}
                      stroke={C.curve}
                      strokeWidth={2}
                    />
                    <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.ink} strokeWidth={2} />
                    {Array.from({ length: 7 }, (_, k) => (
                      <line key={k} x1={cx} y1={cy} x2={r2(cx + r * Math.cos(ang(k)))} y2={r2(cy + r * Math.sin(ang(k)))} stroke={C.ink} strokeWidth={1.4} />
                    ))}
                    <text x={r2(cx + (r + 16) * Math.cos(mid))} y={r2(cy + (r + 16) * Math.sin(mid))} fontSize={16} fontWeight={600} fill={beat >= 2 ? C.tangent : C.curve}>
                      {label}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const solved = result?.ok === true;
        const { a, top, res } = state;
        const subtract = () => {
          if (top.m < SUB.m) {
            setWarn(`${top.m} min no llegan para quitar ${SUB.m} min.`);
            return;
          }
          setWarn(null);
          setState((s) => ({ ...s, res: { h: s.top.h - SUB.h, m: s.top.m - SUB.m }, checked: false }));
        };
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Llevar y pedir</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Arriba: 2 h 50 min + 1 h 40 min, que da 3 h 90 min. Déjalo en forma correcta.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" disabled={a.m < 60} onClick={() => setState((s) => ({ ...s, a: { h: s.a.h + 1, m: s.a.m - 60 }, checked: false }))}>
                    60 min → 1 h
                  </button>
                  <button type="button" disabled={a.h < 1} onClick={() => setState((s) => ({ ...s, a: { h: s.a.h - 1, m: s.a.m + 60 }, checked: false }))}>
                    1 h → 60 min
                  </button>
                </div>
                <p className="nb-lead">Abajo: 8 h 5 min − 5 h 10 min.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" disabled={top.h < 1 || res !== null} onClick={() => setState((s) => ({ ...s, top: { h: s.top.h - 1, m: s.top.m + 60 }, checked: false }))}>
                    Romper 1 h en 60 min
                  </button>
                  <button type="button" disabled={res !== null} onClick={subtract}>
                    Restar
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setWarn(null);
                      setState((s) => ({ ...s, top: INITIAL.top, res: null, checked: false }));
                    }}
                  >
                    Empezar la resta
                  </button>
                </div>
                {warn && <Note tone="purple">{warn}</Note>}
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: barras de horas y minutos">
                  <text x={30} y={40} fontSize={20} fill={solved ? C.tangent : C.ink}>
                    {a.h} h {a.m} min
                  </text>
                  <Bars x={30} y={56} t={a} color={C.curve} />
                  <line x1={20} x2={460} y1={140} y2={140} stroke={C.muted} strokeDasharray="5 4" />
                  <text x={30} y={176} fontSize={20} fill={C.ink}>
                    {top.h} h {top.m} min − 5 h 10 min
                  </text>
                  <Bars x={30} y={190} t={top} color={C.secant} />
                  {res && (
                    <text x={30} y={300} fontSize={20} fill={solved ? C.tangent : C.point}>
                      = {res.h} h {res.m} min
                    </text>
                  )}
                </svg>
                <p className="nb-caption">Barras altas: horas. Barra baja: minutos; la raya marca 60 min.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
