"use client";

import type { KeyboardEvent, PointerEvent } from "react";
import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import {
  Badge,
  CadBackdrop,
  DimLine,
  q,
  TecDefs,
  TPAL,
  useTecId,
} from "./dibujo-tec";

/** Tecnología 1.º ESO · 02 Expresión y comunicación gráfica · 2. Bocetos y croquis. */

/** Reto: croquis de una tapa de 60 × 40 mm con un agujero de Ø 20 mm, en papel cuadriculado de 10 mm por cuadro.
 *  Hay que encajar el contorno en 6 × 4 cuadros. */
export const W_MM = 60;
export const H_MM = 40;
export const CELL_MM = 10;

type State = { w: number; h: number; checked: boolean };
const INITIAL: State = { w: 1, h: 1, checked: false };
const int = (v: unknown) => (typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= 10 ? v : 1);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { w: int(s.w), h: int(s.h), checked: s.checked === true };
};

export function checkSketch(w: number, h: number) {
  const ww = W_MM / CELL_MM;
  const hh = H_MM / CELL_MM;
  if (w === ww && h === hh) return { ok: true, message: "Conseguido: 6 × 4 cuadros de 10 mm son 60 × 40 mm. El croquis guarda las proporciones de la tapa y ya se puede acotar." };
  if (w * hh === h * ww) return { ok: false, message: `${w} × ${h} cuadros tiene la forma de la tapa, pero no su tamaño: cada cuadro vale 10 mm.` };
  return { ok: false, message: `${w} × ${h} cuadros son ${w * CELL_MM} × ${h * CELL_MM} mm. La tapa mide 60 × 40 mm.` };
}

/** Cuadrícula del reto: 21 px por cuadro. */
const G = 21;
const GX = 86;
const GY = 54;

/** Trazo «a mano alzada»: contorno de croquis ligeramente orgánico. */
const wobbly = (x: number, y: number, w: number, h: number) =>
  `M${q(x + 1.5)},${q(y - 0.8)} L${q(x + w - 1)},${q(y + 1.2)} L${q(x + w + 1.2)},${q(y + h - 1.2)} L${q(x - 0.8)},${q(y + h + 0.8)} Z`;

const FORMATS = [
  { id: "boceto", title: "Boceto", sub: "Para explorar ideas", info: "A mano alzada, rápido, sin medidas ni instrumentos." },
  { id: "croquis", title: "Croquis", sub: "Para comunicar medidas", info: "A mano alzada, proporcionado y con las cotas reales anotadas." },
  { id: "plano", title: "Plano", sub: "Para fabricar en taller", info: "Con instrumentos o CAD, a escala exacta y según normas de acotación." },
] as const;

export default function L09Croquis() {
  const svgId = useTecId();
  const [state, setState] = useNotebookState("tec1-09", INITIAL, validate);
  const [fmtIdx, setFmtIdx] = useState(1);

  const result = state.checked ? checkSketch(state.w, state.h) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Boceto, croquis y plano",
      beats: 3,
      tutor: {
        say: ["Un objeto se dibuja de forma distinta según el momento del proyecto: para pensar, para comunicar o para fabricar."],
        doubts: [{ id: "mano", label: "¿A mano alzada es dibujar mal?", message: "No: las líneas deben ser claras y las proporciones razonables. Lo que cambia es que no se usan instrumentos." }],
      },
    },
    {
      title: "Cómo se hace un croquis",
      beats: 3,
      tutor: {
        say: ["El croquis se dibuja a mano, pero proporcionado y con medidas. El papel cuadriculado ayuda a mantener las proporciones."],
        doubts: [{ id: "medir", label: "¿Con qué tomo las medidas?", message: "Con una regla o, mejor, con un calibre (pie de rey) si la pieza es pequeña." }],
      },
    },
    {
      title: "Encaja el croquis",
      done: solved,
      tutor: {
        say: ["Arrastra los bordes del croquis en la cuadrícula hasta encajar los 60 × 40 mm."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cada cuadro vale 10 mm: 60 mm son 6 cuadros." }],
      },
    },
  ];

  const resetAll = () => {
    setFmtIdx(1);
    setState(INITIAL);
  };

  return (
    <Notebook lessonId="tec1-09" title="Bocetos y croquis" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L09Body
          svgId={svgId}
          page={page}
          beat={beat}
          state={state}
          setState={setState}
          result={result}
          solved={solved}
          fmtIdx={fmtIdx}
          setFmtIdx={setFmtIdx}
        />
      )}
    </Notebook>
  );
}

function L09Body({
  svgId,
  page,
  beat,
  state,
  setState,
  result,
  solved,
  fmtIdx,
  setFmtIdx,
}: {
  svgId: string;
  page: number;
  beat: number;
  state: State;
  setState: (updater: State | ((prev: State) => State)) => void;
  result: { ok: boolean; message: string } | null;
  solved: boolean;
  fmtIdx: number;
  setFmtIdx: (v: number) => void;
}) {
  if (page === 0) {
    const visible = beat + 1;
    const activeFmt = FORMATS[Math.min(fmtIdx, visible - 1)]!;

    return (
      <>
        <PageHeading eyebrow="Explicar; pensar, comunicar, fabricar">Boceto, croquis y plano</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Boceto: dibujo rápido a mano alzada, sin medidas ni instrumentos. Sirve para explorar ideas.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Croquis: a mano alzada, pero proporcionado y acotado. Sirve para comunicar o tomar medidas de un objeto real.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Plano: dibujado con instrumentos o CAD, a escala exacta y normalizado. Con él se fabrica la pieza.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparativa de boceto, croquis y plano de una misma tapa">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Evolución del dibujo técnico · pulsa una lámina" />

              {/* Boceto */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Boceto: para explorar ideas"
                data-notebook-interactive="true"
                style={{ cursor: "pointer" }}
                onClick={(e) => {
                  e.stopPropagation();
                  setFmtIdx(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    e.stopPropagation();
                    setFmtIdx(0);
                  }
                }}
              >
                <rect x={24} y={48} width={132} height={192} rx={7} fill="#ffffff" stroke={fmtIdx === 0 ? TPAL.blueprint : TPAL.panelBorder} strokeWidth={fmtIdx === 0 ? 1.9 : 1.1} />
                <path d={wobbly(42, 92, 96, 64)} fill="none" stroke={TPAL.muted} strokeWidth={1.3} />
                <path d={wobbly(46, 95, 88, 58)} fill="none" stroke={TPAL.ink} strokeWidth={1.4} />
                <circle cx={90} cy={124} r={14} fill="none" stroke={TPAL.ink} strokeWidth={1.3} />
                <text x={90} y={200} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.blueprint}>
                  1. Boceto
                </text>
                <text x={90} y={216} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
                  sin medidas
                </text>
              </g>

              {/* Croquis */}
              {beat >= 1 && (
                <g
                  role="button"
                  tabIndex={0}
                  aria-label="Croquis: proporcionado y acotado"
                  data-notebook-interactive="true"
                  style={{ cursor: "pointer" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setFmtIdx(1);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      setFmtIdx(1);
                    }
                  }}
                >
                  <rect x={174} y={48} width={132} height={192} rx={7} fill="#ffffff" stroke={fmtIdx === 1 ? TPAL.warn : TPAL.panelBorder} strokeWidth={fmtIdx === 1 ? 1.9 : 1.1} />
                  <path d={wobbly(192, 92, 96, 64)} fill={TPAL.warnSoft} stroke={TPAL.ink} strokeWidth={1.6} />
                  <circle cx={240} cy={124} r={16} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.4} />
                  <text x={240} y={84} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.warn}>
                    60
                  </text>
                  <text x={295} y={128} fontSize={10.5} fontWeight={700} fill={TPAL.warn}>
                    40
                  </text>
                  <text x={240} y={200} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.warn}>
                    2. Croquis
                  </text>
                  <text x={240} y={216} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
                    proporcionado + cotas
                  </text>
                </g>
              )}

              {/* Plano */}
              {beat >= 2 && (
                <g
                  role="button"
                  tabIndex={0}
                  aria-label="Plano: a escala y normalizado"
                  data-notebook-interactive="true"
                  style={{ cursor: "pointer" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setFmtIdx(2);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      setFmtIdx(2);
                    }
                  }}
                >
                  <rect x={324} y={48} width={132} height={192} rx={7} fill="#ffffff" stroke={fmtIdx === 2 ? TPAL.ok : TPAL.panelBorder} strokeWidth={fmtIdx === 2 ? 1.9 : 1.1} />
                  <rect x={342} y={92} width={96} height={64} fill={`url(#${svgId}-steel)`} stroke={TPAL.ink} strokeWidth={1.8} />
                  <circle cx={390} cy={124} r={16} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.6} />
                  <line x1={390} x2={390} y1={102} y2={146} stroke={TPAL.blueprint} strokeWidth={0.8} strokeDasharray="4 2 1 2" />
                  <line x1={368} x2={412} y1={124} y2={124} stroke={TPAL.blueprint} strokeWidth={0.8} strokeDasharray="4 2 1 2" />
                  <DimLine x1={342} y1={92} x2={438} y2={92} label="60" offset={-16} color={TPAL.ok} />
                  <text x={390} y={200} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ok}>
                    3. Plano
                  </text>
                  <text x={390} y={216} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
                    escala + normas
                  </text>
                </g>
              )}

              <rect x={24} y={256} width={432} height={42} rx={7} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.2} />
              <text x={36} y={274} fontSize={11} fontWeight={700} fill={TPAL.blueprintDark}>
                {`${activeFmt.title} · ${activeFmt.sub}`}
              </text>
              <text x={36} y={290} fontSize={10} fill={TPAL.ink}>
                {activeFmt.info}
              </text>
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    return (
      <>
        <PageHeading eyebrow="Explicar; de fuera hacia dentro">Cómo se hace un croquis</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Primero se encaja el contorno general: un rectángulo con las proporciones de la pieza, contando cuadros.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Después se añaden ejes de simetría y detalles interiores: agujeros, ranuras o chaflanes.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Por último se mide la pieza real con regla o calibre y se escriben las cotas en milímetros.</p>
              <Note tone="blue">El croquis guarda las proporciones aunque no esté a escala exacta.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pasos para dibujar un croquis en cuadrícula y acotarlo">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Método en tres pasos · papel cuadriculado" />

              {/* Cuadrícula de croquis 12×8 */}
              <rect x={84} y={66} width={312} height={208} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1} />
              {Array.from({ length: 13 }, (_, i) => (
                <line key={`v${i}`} x1={84 + i * 26} x2={84 + i * 26} y1={66} y2={274} stroke={TPAL.blueprintGrid} strokeWidth={0.9} />
              ))}
              {Array.from({ length: 9 }, (_, i) => (
                <line key={`h${i}`} x1={84} x2={396} y1={66 + i * 26} y2={66 + i * 26} stroke={TPAL.blueprintGrid} strokeWidth={0.9} />
              ))}

              {/* Paso 1: contorno */}
              <path d={wobbly(162, 118, 156, 104)} fill={TPAL.woodLight} fillOpacity={0.4} stroke={TPAL.ink} strokeWidth={2.2} />

              {/* Paso 2: ejes + agujero */}
              {beat >= 1 && (
                <g pointerEvents="none">
                  <line x1={240} x2={240} y1={110} y2={230} stroke={TPAL.blueprint} strokeWidth={1} strokeDasharray="5 2 1 2" />
                  <line x1={154} x2={326} y1={170} y2={170} stroke={TPAL.blueprint} strokeWidth={1} strokeDasharray="5 2 1 2" />
                  <circle cx={240} cy={170} r={26} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2} />
                </g>
              )}

              {/* Paso 3: cotas */}
              {beat >= 2 && (
                <g pointerEvents="none">
                  <DimLine x1={162} y1={118} x2={318} y2={118} label="60" offset={-20} color={TPAL.warn} />
                  <DimLine x1={318} y1={118} x2={318} y2={222} label="40" offset={-22} color={TPAL.warn} />
                  <Badge x={240} y={248} text="Ø 20" tone="warn" />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const rw = state.w * G;
  const rh = state.h * G;
  const r = Math.min(rw, rh) * 0.25;

  const setSize = (nextW: number, nextH: number) => {
    const w = Math.max(1, Math.min(10, nextW));
    const h = Math.max(1, Math.min(10, nextH));
    setState((s) => (s.w === w && s.h === h ? s : { w, h, checked: false }));
  };

  const localPt = (e: PointerEvent<SVGGElement>) => {
    const svg = e.currentTarget.ownerSVGElement;
    const matrix = svg?.getScreenCTM?.();
    if (!svg || !matrix) return null;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    return pt.matrixTransform(matrix.inverse());
  };

  const onWKey = (e: KeyboardEvent<SVGGElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    e.stopPropagation();
    setSize(state.w + (e.key === "ArrowRight" ? 1 : -1), state.h);
  };

  const onHKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
    setSize(state.w, state.h + d);
  };

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Encaja el croquis</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Una tapa mide 60 × 40 mm y tiene un agujero en el centro. Encaja su contorno en el papel cuadriculado, donde cada cuadro vale 10 mm.</p>
          <p className="nb-caption">Arrastra los bordes azul (ancho) y morado (alto) del croquis sobre la cuadrícula.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrícula CAD para ajustar el ancho y alto del croquis">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Papel cuadriculado · 1 cuadro = 10 mm" />

            {/* Papel blanco cuadriculado 10×10 */}
            <rect x={GX} y={GY} width={10 * G} height={10 * G} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={1.1} />
            {Array.from({ length: 11 }, (_, i) => (
              <g key={i} pointerEvents="none">
                <line x1={GX + i * G} x2={GX + i * G} y1={GY} y2={GY + 10 * G} stroke={i % 5 === 0 ? "#cbd5e1" : TPAL.blueprintGrid} strokeWidth={i % 5 === 0 ? 1 : 0.7} />
                <line x1={GX} x2={GX + 10 * G} y1={GY + i * G} y2={GY + i * G} stroke={i % 5 === 0 ? "#cbd5e1" : TPAL.blueprintGrid} strokeWidth={i % 5 === 0 ? 1 : 0.7} />
                {i > 0 && i % 2 === 0 && (
                  <>
                    <text x={GX + i * G} y={GY - 5} textAnchor="middle" fontSize={8.5} fill={TPAL.muted}>
                      {i * CELL_MM}
                    </text>
                    <text x={GX - 5} y={GY + i * G + 3} textAnchor="end" fontSize={8.5} fill={TPAL.muted}>
                      {i * CELL_MM}
                    </text>
                  </>
                )}
              </g>
            ))}

            {/* Croquis de la tapa */}
            <path
              d={wobbly(GX, GY, rw, rh)}
              fill={solved ? TPAL.okSoft : TPAL.blueprintSoft}
              fillOpacity={0.7}
              stroke={solved ? TPAL.ok : TPAL.ink}
              strokeWidth={2}
              pointerEvents="none"
            />
            <line x1={GX + rw / 2} x2={GX + rw / 2} y1={GY + 3} y2={GY + rh - 3} stroke={TPAL.blueprint} strokeWidth={0.8} strokeDasharray="4 2 1 2" pointerEvents="none" />
            <line x1={GX + 3} x2={GX + rw - 3} y1={GY + rh / 2} y2={GY + rh / 2} stroke={TPAL.blueprint} strokeWidth={0.8} strokeDasharray="4 2 1 2" pointerEvents="none" />
            <circle cx={q(GX + rw / 2)} cy={q(GY + rh / 2)} r={q(r)} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.6} pointerEvents="none" />

            {/* Asa derecha: ancho */}
            <g
              role="button"
              tabIndex={0}
              aria-label={`ancho: ${state.w} cuadros`}
              data-notebook-interactive="true"
              style={{ cursor: "ew-resize" }}
              onPointerDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                e.currentTarget.focus();
                e.currentTarget.setPointerCapture?.(e.pointerId);
                const pt = localPt(e);
                if (pt) setSize(Math.round((pt.x - GX) / G), state.h);
              }}
              onPointerMove={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                  e.preventDefault();
                  const pt = localPt(e);
                  if (pt) setSize(Math.round((pt.x - GX) / G), state.h);
                }
              }}
              onPointerUp={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) e.currentTarget.releasePointerCapture?.(e.pointerId);
              }}
              onKeyDown={onWKey}
            >
              <rect x={q(GX + rw - 13)} y={GY + 4} width={26} height={q(Math.max(16, rh - 8))} fill="transparent" />
              <rect x={q(GX + rw - 4.5)} y={q(GY + rh / 2 - 11)} width={9} height={22} rx={3.5} fill={TPAL.blueprint} stroke="#ffffff" strokeWidth={1.4} />
            </g>

            {/* Asa inferior: alto */}
            <g
              role="button"
              tabIndex={0}
              aria-label={`alto: ${state.h} cuadros`}
              data-notebook-interactive="true"
              style={{ cursor: "ns-resize" }}
              onPointerDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                e.currentTarget.focus();
                e.currentTarget.setPointerCapture?.(e.pointerId);
                const pt = localPt(e);
                if (pt) setSize(state.w, Math.round((pt.y - GY) / G));
              }}
              onPointerMove={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                  e.preventDefault();
                  const pt = localPt(e);
                  if (pt) setSize(state.w, Math.round((pt.y - GY) / G));
                }
              }}
              onPointerUp={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) e.currentTarget.releasePointerCapture?.(e.pointerId);
              }}
              onKeyDown={onHKey}
            >
              <rect x={GX + 4} y={q(GY + rh - 13)} width={q(Math.max(16, rw - 8))} height={26} fill="transparent" />
              <rect x={q(GX + rw / 2 - 11)} y={q(GY + rh - 4.5)} width={22} height={9} rx={3.5} fill={TPAL.accent} stroke="#ffffff" strokeWidth={1.4} />
            </g>

            {/* Asa esquina 2D */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Redimensionar contorno del croquis"
              data-notebook-interactive="true"
              style={{ cursor: "nwse-resize" }}
              onPointerDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                e.currentTarget.focus();
                e.currentTarget.setPointerCapture?.(e.pointerId);
                const pt = localPt(e);
                if (pt) setSize(Math.round((pt.x - GX) / G), Math.round((pt.y - GY) / G));
              }}
              onPointerMove={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                  e.preventDefault();
                  const pt = localPt(e);
                  if (pt) setSize(Math.round((pt.x - GX) / G), Math.round((pt.y - GY) / G));
                }
              }}
              onPointerUp={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) e.currentTarget.releasePointerCapture?.(e.pointerId);
              }}
              onKeyDown={onWKey}
            >
              <circle cx={q(GX + rw)} cy={q(GY + rh)} r={12} fill="transparent" />
              <circle cx={q(GX + rw)} cy={q(GY + rh)} r={5.5} fill={TPAL.ink} stroke="#ffffff" strokeWidth={1.5} />
            </g>

            {/* Panel lateral de telemetría */}
            <rect x={316} y={54} width={142} height={210} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.1} />
            <text x={328} y={74} fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
              MEDIDAS DEL CROQUIS
            </text>
            <Badge x={387} y={102} text={`${state.w} × ${state.h} cuadros`} tone="blue" w={118} />
            <Badge x={387} y={132} text={`${state.w * CELL_MM} × ${state.h * CELL_MM} mm`} tone={solved ? "ok" : "neutral"} w={118} />
            <Badge
              x={387}
              y={162}
              text={state.w * 4 === state.h * 6 ? "Proporción 3:2 ✓" : "Proporción ≠ 3:2"}
              tone={state.w * 4 === state.h * 6 ? "ok" : "warn"}
              w={118}
            />
            <text x={328} y={196} fontSize={9.5} fill={TPAL.muted}>
              Objetivo: 60 × 40 mm
            </text>
            <text x={328} y={212} fontSize={9.5} fill={TPAL.muted}>
              (6 × 4 cuadros)
            </text>
            <text x={328} y={244} fontSize={9.5} fontWeight={600} fill={TPAL.blueprint}>
              Azul: ancho · Morado: alto
            </text>
          </svg>
        </div>
      </div>
    </>
  );
}
