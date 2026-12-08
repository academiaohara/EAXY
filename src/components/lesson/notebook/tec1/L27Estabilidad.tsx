"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { Card } from "./piezas";

/** Tecnología 1.º ESO · 04 Estructuras · 4. Estabilidad y resistencia. */

/** Reto: un expositor de 60 cm y 2 kg, con el centro de gravedad a 40 cm, debe aguantar inclinado 20° sin volcar.
 *  La base mide como mucho 20 cm y se le puede poner lastre a 2 cm del suelo. Con base de 20 cm basta 1 kg. */
export const MASS = 2;
export const CG = 40;
export const TILT = 20;
const BALLAST_H = 2;
const TAN = Math.tan((TILT * Math.PI) / 180);

type State = { base: number; ballast: number; checked: boolean };
const INITIAL: State = { base: 10, ballast: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const base = typeof s.base === "number" && [10, 15, 20].includes(s.base) ? s.base : 10;
  const ballast = typeof s.ballast === "number" && Number.isInteger(s.ballast * 2) && s.ballast >= 0 && s.ballast <= 4 ? s.ballast : 0;
  return { base, ballast, checked: s.checked === true };
};

/** Altura del centro de gravedad con lastre, en cm. */
export const cgHeight = (ballast: number) => (MASS * CG + ballast * BALLAST_H) / (MASS + ballast);
/** Aguanta si, inclinado, la vertical del centro de gravedad cae dentro de la base. */
export const stands = (base: number, ballast: number) => cgHeight(ballast) * TAN <= base / 2;

export function checkStability(base: number, ballast: number) {
  if (!stands(base, ballast)) return { ok: false, message: `Vuelca: inclinado 20°, la vertical del centro de gravedad (a ${num(cgHeight(ballast), 1)} cm) cae fuera de la base.` };
  if (base === 20 && ballast === 1) return { ok: true, message: "Conseguido: con la base más ancha posible basta 1 kg de lastre. El centro de gravedad baja a unos 27 cm y su vertical cae justo dentro de la base." };
  return { ok: false, message: "No vuelca, pero se puede conseguir con menos lastre." };
}

/** Dibujo del reto: 3 px por cm, gira sobre la esquina inferior derecha de la base. */
const K = 3;
const PIV = { x: 300, y: 236 };

export default function L27Estabilidad() {
  const [state, setState] = useNotebookState("tec1-27", INITIAL, validate);
  const result = state.checked ? checkStability(state.base, state.ballast) : null;
  const solved = result?.ok === true;
  const h = cgHeight(state.ballast);
  const half = (state.base / 2) * K;
  const t = (TILT * Math.PI) / 180;
  const lx = -half;
  const ly = -h * K;
  const cg = { x: PIV.x + lx * Math.cos(t) - ly * Math.sin(t), y: PIV.y + lx * Math.sin(t) + ly * Math.cos(t) };
  const ok = stands(state.base, state.ballast);

  const pages: NotebookPage[] = [
    {
      title: "Resistente, rígida y estable",
      beats: 3,
      tutor: {
        say: ["Una buena estructura cumple tres condiciones a la vez."],
        doubts: [{ id: "rigida", label: "¿Rígida no es lo mismo que resistente?", message: "No: una balda puede no romperse y aun así doblarse tanto que los libros resbalen. Resiste, pero no es rígida." }],
      },
    },
    {
      title: "El listón de canto",
      beats: 2,
      tutor: {
        say: ["El mismo listón se dobla mucho menos colocado de canto que plano."],
        doubts: [{ id: "cuanto", label: "¿Cuánto menos?", message: "La rigidez crece con el cuadrado del canto para un mismo listón: 5 cm frente a 2 cm dan (5 ÷ 2)² ≈ 6 veces." }],
      },
    },
    {
      title: "Que no vuelque",
      done: solved,
      tutor: {
        say: ["Ajusta la base y el lastre para que el expositor aguante inclinado 20° con el menor lastre posible."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Primero la base más ancha que se permite; después sube el lastre de medio en medio kilo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-27" title="Estabilidad y resistencia" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · tres condiciones">Resistente, rígida y estable</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Resistente: soporta las cargas sin romperse.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Rígida: se deforma poco. Una balda que se dobla mucho no sirve aunque no se rompa.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Estable: no vuelca. Lo es mientras la vertical de su centro de gravedad caiga dentro de la base.</p>
                    <Note tone="blue">Base ancha y centro de gravedad bajo: más estable.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Resistente, rígida y estable">
                    <Card x={110} y={80} w={160} h={50} label="resistente" sub="no se rompe" color={C.curve} />
                    <Card x={110} y={160} w={160} h={50} label="rígida" sub="se deforma poco" color={C.secant} active={beat >= 1} />
                    <Card x={110} y={240} w={160} h={50} label="estable" sub="no vuelca" color={C.tangent} active={beat >= 2} />
                    {beat >= 2 && (
                      <g transform="rotate(15 380 270)">
                        <rect x={330} y={262} width={50} height={8} fill={`${C.muted}66`} stroke={C.ink} />
                        <rect x={350} y={150} width={10} height={112} fill={`${C.secant}55`} stroke={C.ink} />
                      </g>
                    )}
                    {beat >= 2 && <circle cx={370} cy={209} r={5} fill={C.derivative} />}
                    {beat >= 2 && <line x1={370} x2={370} y1={209} y2={282} stroke={C.tangent} strokeDasharray="4 3" />}
                    {beat >= 2 && <line x1={300} x2={460} y1={283} y2={283} stroke={C.muted} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · rigidez de una viga">El listón de canto</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un listón de 2 × 5 cm colocado plano, con los 5 cm en horizontal, se dobla mucho con un peso en el centro.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El mismo listón de canto, con los 5 cm en vertical, se dobla unas seis veces menos. Mismo material, distinta colocación.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Listón plano muy doblado y listón de canto casi recto">
                    <rect x={60} y={60} width={50} height={20} fill={`${C.secant}55`} stroke={C.ink} />
                    <text x={85} y={100} textAnchor="middle" fontSize={11} fill={C.muted}>
                      plano
                    </text>
                    <path d="M150,70 Q290,150 430,70" fill="none" stroke={C.secant} strokeWidth={8} />
                    <Arrow x1={290} y1={60} x2={290} y2={104} color={C.ink} />
                    {beat >= 1 && <rect x={75} y={170} width={20} height={50} fill={`${C.tangent}55`} stroke={C.ink} />}
                    {beat >= 1 && (
                      <text x={85} y={240} textAnchor="middle" fontSize={11} fill={C.muted}>
                        de canto
                      </text>
                    )}
                    {beat >= 1 && <path d="M150,200 Q290,214 430,200" fill="none" stroke={C.tangent} strokeWidth={14} />}
                    {beat >= 1 && <Arrow x1={290} y1={160} x2={290} y2={196} color={C.ink} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Que no vuelque</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un expositor de 60 cm y 2 kg tiene su centro de gravedad a 40 cm. Debe aguantar inclinado 20° sin volcar, con una base de 20 cm como mucho. Usa el menor lastre posible.</p>
                <p className="nb-caption">Arrastra los puntos de las escalas. El lastre va pegado a la base.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((st) => ({ ...st, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: base y lastre de un expositor inclinado">
                  <line x1={100} x2={440} y1={PIV.y} y2={PIV.y} stroke={C.muted} strokeWidth={2} />
                  <g transform={`rotate(${TILT} ${PIV.x} ${PIV.y})`}>
                    <rect x={PIV.x - 2 * half} y={PIV.y - 2 * K} width={2 * half} height={2 * K} fill={`${C.muted}88`} stroke={C.ink} />
                    {state.ballast > 0 && <rect x={PIV.x - half - state.ballast * 6} y={PIV.y - 2 * K - 10} width={state.ballast * 12} height={10} fill={C.ink} />}
                    <rect x={PIV.x - half - 2 * K} y={PIV.y - 60 * K} width={4 * K} height={58 * K} fill={`${C.secant}55`} stroke={C.ink} />
                  </g>
                  <circle cx={cg.x} cy={cg.y} r={6} fill={C.derivative} />
                  <line x1={cg.x} x2={cg.x} y1={cg.y} y2={PIV.y + 14} stroke={ok ? C.tangent : C.derivative} strokeWidth={2} strokeDasharray="5 4" />
                  <circle cx={PIV.x} cy={PIV.y} r={4} fill={C.ink} />
                  <text x={PIV.x + 10} y={PIV.y + 18} fontSize={11} fill={C.muted}>
                    borde de la base
                  </text>
                  <text x={460} y={24} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>
                    {`centro de gravedad a ${num(h, 1)} cm`}
                  </text>
                  <Scale x0={150} y={276} width={200} min={10} max={20} step={5} value={state.base} label="base" unit="cm" color={C.point} onChange={(v) => setState((st) => (st.base === v ? st : { ...st, base: v, checked: false }))} />
                  <Scale x0={150} y={306} width={200} min={0} max={4} step={0.5} value={state.ballast} label="lastre" unit="kg" color={C.curve} onChange={(v) => setState((st) => (st.ballast === v ? st : { ...st, ballast: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
