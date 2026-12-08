"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";

/** Tecnología 1.º ESO · 02 Expresión y comunicación gráfica · 3. Acotación de piezas. */

/** Reto: una pieza escalonada lleva dos cotas debajo, la parcial de 30 mm y la total de 100 mm.
 *  Colocarlas fuera de la pieza, sin pisarse y sin que se crucen: la pequeña más cerca (0 < d₃₀ < d₁₀₀). */
type State = { d30: number; d100: number; checked: boolean };
const INITIAL: State = { d30: 0, d100: 0, checked: false };
const int = (v: unknown) => (typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= 4 ? v : 0);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { d30: int(s.d30), d100: int(s.d100), checked: s.checked === true };
};

export function checkDims(d30: number, d100: number) {
  if (d30 === 0 || d100 === 0) return { ok: false, message: "Una cota está sobre la arista de la pieza: no se distingue del contorno. Sácala fuera." };
  if (d30 === d100) return { ok: false, message: "Las dos cotas están en el mismo renglón y se pisan." };
  if (d30 > d100) return { ok: false, message: "La auxiliar de la cota de 30 cruza la línea de la cota de 100. La cota pequeña va más cerca de la pieza." };
  return { ok: true, message: "Conseguido: las dos cotas quedan fuera de la pieza, la pequeña más cerca y la grande más lejos, sin que ninguna línea se cruce." };
}

/** Pieza del reto: 2,4 px por mm. */
const K = 2.4;
const X0 = 110;
const BOTTOM = 150;
const ROW = 18;
const XS = (mm: number) => X0 + mm * K;

/** Cota horizontal con flechas, a la altura y, entre x1 y x2. */
function Dim({ x1, x2, y, label, color = C.ink }: { x1: number; x2: number; y: number; label: string; color?: string }) {
  return (
    <g>
      <line x1={x1} x2={x2} y1={y} y2={y} stroke={color} strokeWidth={1} />
      <path d={`M${x1},${y} l8,-3 l0,6 z`} fill={color} />
      <path d={`M${x2},${y} l-8,-3 l0,6 z`} fill={color} />
      <text x={(x1 + x2) / 2} y={y - 4} textAnchor="middle" fontSize={12} fill={color}>
        {label}
      </text>
    </g>
  );
}

export default function L10Acotacion() {
  const [state, setState] = useNotebookState("tec1-10", INITIAL, validate);
  const result = state.checked ? checkDims(state.d30, state.d100) : null;
  const solved = result?.ok === true;
  const y30 = BOTTOM + state.d30 * ROW;
  const y100 = BOTTOM + state.d100 * ROW;
  const crossing = state.d30 > state.d100 && state.d100 > 0;
  const piece = `M${XS(0)},${BOTTOM} L${XS(0)},${BOTTOM - 40 * K} L${XS(30)},${BOTTOM - 40 * K} L${XS(30)},${BOTTOM - 20 * K} L${XS(100)},${BOTTOM - 20 * K} L${XS(100)},${BOTTOM} Z`;

  const pages: NotebookPage[] = [
    {
      title: "Elementos de una cota",
      beats: 3,
      tutor: {
        say: ["Acotar es escribir las medidas reales de la pieza sobre el dibujo, siguiendo unas normas."],
        doubts: [{ id: "unidades", label: "¿Por qué no se escribe «mm»?", message: "En dibujo técnico las cotas van en milímetros por norma, así que no hace falta poner la unidad." }],
      },
    },
    {
      title: "Normas de acotación",
      beats: 3,
      tutor: {
        say: ["Las normas hacen que cualquiera lea el plano igual: cotas fuera de la pieza, sin cruzarse y sin repetir medidas."],
        doubts: [{ id: "escala", label: "¿Y si el dibujo está a escala?", message: "Se escriben siempre las medidas reales, aunque el dibujo sea más pequeño o más grande." }],
      },
    },
    {
      title: "Coloca las cotas",
      done: solved,
      tutor: {
        say: ["Coloca la cota de 30 y la de 100 debajo de la pieza siguiendo las normas."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Ninguna sobre la arista, cada una en su renglón, y la pequeña más cerca de la pieza." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-10" title="Acotación de piezas" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · auxiliares, línea de cota y cifra">Elementos de una cota</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las líneas auxiliares salen del contorno, sin tocarlo, y marcan dónde empieza y acaba la medida.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La línea de cota, fina y con flechas, va entre las dos auxiliares, paralela a la arista que se mide.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>La cifra va encima, centrada, con la medida real en milímetros.</p>
                    <Note tone="blue">Ø delante de un diámetro, R delante de un radio.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Una arista con sus líneas auxiliares, línea de cota y cifra">
                    <rect x={120} y={80} width={240} height={100} fill={`${C.secant}22`} stroke={C.ink} strokeWidth={2.5} />
                    <line x1={120} x2={120} y1={186} y2={240} stroke={C.curve} strokeWidth={beat === 0 ? 2 : 1} />
                    <line x1={360} x2={360} y1={186} y2={240} stroke={C.curve} strokeWidth={beat === 0 ? 2 : 1} />
                    {beat >= 1 && <Dim x1={120} x2={360} y={230} label={beat >= 2 ? "100" : ""} color={beat === 1 ? C.derivative : C.ink} />}
                    {beat >= 2 && <circle cx={240} cy={130} r={24} fill="#fff" stroke={C.ink} strokeWidth={2} />}
                    {beat >= 2 && (
                      <text x={276} y={134} fontSize={12} fill={C.tangent}>
                        Ø 20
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
              <PageHeading eyebrow="Explicar · cotas claras y sin repetir">Normas de acotación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las cotas van fuera de la pieza siempre que se pueda.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las pequeñas más cerca y las grandes más lejos: así las líneas no se cruzan.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Cada medida una sola vez. Si están 30 y 100, la de 70 sobra: se deduce restando.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pieza escalonada con sus cotas ordenadas">
                    <path d={piece} fill={`${C.secant}22`} stroke={C.ink} strokeWidth={2.5} />
                    {[0, 30, 100].map((mm) => (
                      <line key={mm} x1={XS(mm)} x2={XS(mm)} y1={BOTTOM + 6} y2={BOTTOM + (mm === 30 ? 1 : 2) * ROW + 26 + 6} stroke={C.ink} strokeWidth={0.8} opacity={beat >= 1 || mm !== 30 ? 1 : 0} />
                    ))}
                    <Dim x1={XS(0)} x2={XS(100)} y={BOTTOM + 2 * ROW + 26} label="100" />
                    {beat >= 1 && <Dim x1={XS(0)} x2={XS(30)} y={BOTTOM + ROW + 26} label="30" color={C.tangent} />}
                    {beat >= 2 && <Dim x1={XS(30)} x2={XS(100)} y={BOTTOM + ROW + 26} label="70" color={C.curve} />}
                    {beat >= 2 && <line x1={XS(55)} x2={XS(75)} y1={BOTTOM + ROW + 14} y2={BOTTOM + ROW + 36} stroke={C.curve} strokeWidth={2} />}
                    {beat >= 2 && (
                      <text x={XS(100) + 12} y={BOTTOM + ROW + 30} fontSize={12} fill={C.curve}>
                        sobra
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Coloca las cotas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Debajo de la pieza van dos cotas: la del escalón, 30 mm, y la del largo total, 100 mm. Colócalas siguiendo las normas.</p>
                <p className="nb-caption">Arrastra los puntos de las escalas: cada paso baja la cota un renglón.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: renglón de la cota de 30 y de la cota de 100">
                  <path d={piece} fill={`${C.secant}22`} stroke={C.ink} strokeWidth={2.5} />
                  <line x1={XS(0)} x2={XS(0)} y1={BOTTOM + 4} y2={Math.max(y30, y100) + 6} stroke={C.ink} strokeWidth={0.8} />
                  <line x1={XS(30)} x2={XS(30)} y1={BOTTOM + 4} y2={y30 + 6} stroke={crossing ? C.curve : C.ink} strokeWidth={crossing ? 2 : 0.8} />
                  <line x1={XS(100)} x2={XS(100)} y1={BOTTOM + 4} y2={y100 + 6} stroke={C.ink} strokeWidth={0.8} />
                  <Dim x1={XS(0)} x2={XS(100)} y={y100} label="100" color={solved ? C.tangent : C.ink} />
                  <Dim x1={XS(0)} x2={XS(30)} y={y30} label="30" color={solved ? C.tangent : C.derivative} />
                  <Scale x0={170} y={270} width={160} min={0} max={4} step={1} value={state.d30} label="cota de 30" unit="" color={C.derivative} onChange={(v) => setState((s) => (s.d30 === v ? s : { ...s, d30: v, checked: false }))} />
                  <Scale x0={170} y={302} width={160} min={0} max={4} step={1} value={state.d100} label="cota de 100" unit="" color={C.point} onChange={(v) => setState((s) => (s.d100 === v ? s : { ...s, d100: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
