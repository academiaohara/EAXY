"use client";

import type { KeyboardEvent, PointerEvent } from "react";
import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { useTween } from "../tween";
import {
  Badge,
  CadBackdrop,
  DimLine,
  IsoBlock,
  q,
  TecDefs,
  ToggleChip,
  TPAL,
  useTecId,
} from "./dibujo-tec";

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

/** Dibujo CAD del reto: 18 px por cm. */
const PX = 18;
const BX = 64;
const BY = 56;
const CELL = PITCH * PX; // 45 px

function PencilHole({ cx, cy, fit, index }: { cx: number; cy: number; fit: boolean; index: number }) {
  const colors = ["#eab308", "#3b82f6", "#16a34a", "#ef4444"];
  const body = colors[index % colors.length]!;
  return (
    <g pointerEvents="none">
      {/* Taladro en la madera */}
      <circle cx={q(cx)} cy={q(cy)} r={12} fill={fit ? "#92622a" : "#fca5a5"} stroke={fit ? TPAL.woodStroke : TPAL.warn} strokeWidth={1.2} />
      <circle cx={q(cx)} cy={q(cy + 1)} r={9} fill={fit ? "#5c3a14" : "#ef4444"} fillOpacity={0.55} />
      {/* Lápiz en perspectiva ligera */}
      <rect x={q(cx - 4)} y={q(cy - 18)} width={8} height={18} rx={1.5} fill={body} stroke={TPAL.ink} strokeWidth={0.9} />
      <polygon points={`${q(cx - 4)},${q(cy - 18)} ${q(cx)},${q(cy - 26)} ${q(cx + 4)},${q(cy - 18)}`} fill={TPAL.woodLight} stroke={TPAL.ink} strokeWidth={0.9} />
      <polygon points={`${q(cx - 1.5)},${q(cy - 23)} ${q(cx)},${q(cy - 26)} ${q(cx + 1.5)},${q(cy - 23)}`} fill={TPAL.ink} />
    </g>
  );
}

export default function L04Problema() {
  const svgId = useTecId();
  const [state, setState] = useNotebookState("tec1-04", INITIAL, validate);
  const [testPencils, setTestPencils] = useState(false);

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
        say: ["Arrastra los tiradores del bloque de madera para cambiar columnas y filas."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cada agujero ocupa 2,5 cm. En 10 cm caben 4 columnas; en 8 cm, 3 filas." }],
      },
    },
  ];

  const resetAll = () => {
    setTestPencils(false);
    setState(INITIAL);
  };

  return (
    <Notebook lessonId="tec1-04" title="Identificar un problema y buscar información" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L04Body
          svgId={svgId}
          page={page}
          beat={beat}
          state={state}
          setState={setState}
          result={result}
          solved={solved}
          ok={ok}
          holes={holes}
          testPencils={testPencils}
          setTestPencils={setTestPencils}
        />
      )}
    </Notebook>
  );
}

function L04Body({
  svgId,
  page,
  beat,
  state,
  setState,
  result,
  solved,
  ok,
  holes,
  testPencils,
  setTestPencils,
}: {
  svgId: string;
  page: number;
  beat: number;
  state: State;
  setState: (updater: State | ((prev: State) => State)) => void;
  result: { ok: boolean; message: string } | null;
  solved: boolean;
  ok: boolean;
  holes: { c: number; r: number }[];
  testPencils: boolean;
  setTestPencils: (v: boolean | ((p: boolean) => boolean)) => void;
}) {
  const dropAnim = useTween(testPencils || beat >= 2 ? 1 : 0, `${page}-${beat}-${testPencils}`);

  if (page === 0) {
    return (
      <>
        <PageHeading eyebrow="Explicar; enunciados precisos">Definir bien el problema</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>«Hay que hacer algo con las mochilas» no dice qué construir ni cómo saber si ha salido bien.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Un enunciado técnico fija cuánto, con qué y hasta dónde: 25 mochilas sin tocar el suelo, en madera del taller y por menos de 20 €.</p>
              <Note tone="blue">Cuanto más concreto el enunciado, más fácil evaluar el resultado.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="De enunciado vago a pliego de especificaciones técnicas">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Pliego de condiciones · del problema al diseño" />

              {/* Nota vaga arriba */}
              <rect x={36} y={42} width={408} height={48} rx={8} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.4} strokeDasharray="5 3" />
              <text x={52} y={62} fontSize={10} fontWeight={700} fill={TPAL.warn}>
                ENUNCIADO VAGO (NO SIRVE PARA DISEÑAR)
              </text>
              <text x={52} y={80} fontSize={12} fontWeight={600} fill={TPAL.ink}>
                «Hay que hacer algo con las mochilas del aula»
              </text>

              {beat >= 1 && (
                <g pointerEvents="none">
                  {/* Perchero técnico acotado */}
                  <rect x={36} y={108} width={408} height={190} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.4} />
                  <text x={52} y={128} fontSize={10} fontWeight={700} fill={TPAL.blueprint}>
                    ENUNCIADO PRECISO · ESPECIFICACIONES MEDIBLES
                  </text>

                  {/* Dibujo del perchero en madera 2.5D */}
                  <IsoBlock
                    x={60}
                    y={160}
                    w={230}
                    h={22}
                    dx={7}
                    dy={-5}
                    frontFill={`url(#${svgId}-wood)`}
                    topFill={TPAL.woodLight}
                    sideFill={TPAL.woodDark}
                    stroke={TPAL.woodStroke}
                  />
                  {[0, 1, 2, 3, 4].map((k) => {
                    const hx = 82 + k * 46;
                    return (
                      <path
                        key={k}
                        d={`M${hx},176 L${hx},192 Q${hx},200 ${hx + 7},200 Q${hx + 12},200 ${hx + 12},194`}
                        fill="none"
                        stroke={TPAL.steelStroke}
                        strokeWidth={2.4}
                        strokeLinecap="round"
                      />
                    );
                  })}
                  <DimLine x1={60} y1={160} x2={290} y2={160} label="25 mochilas (sin suelo)" offset={-18} color={TPAL.blueprint} />

                  {/* 3 especificaciones */}
                  <Badge x={372} y={162} text="Qué: 25 mochilas" tone="ok" w={128} />
                  <Badge x={372} y={194} text="Material: pino taller" tone="blue" w={128} />
                  <Badge x={372} y={226} text="Límite: ≤ 20,00 €" tone="accent" w={128} />

                  <text x={60} y={266} fontSize={11} fontWeight={600} fill={TPAL.ok}>
                    ✓ Ahora sí se puede dimensionar, presupuestar y comprobar si funciona.
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    return (
      <>
        <PageHeading eyebrow="Explicar; lo que debe cumplir y sus límites">Requisitos y restricciones</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Requisito: lo que la solución debe lograr. Este portalápices tiene que sostener al menos 10 lápices.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Restricción: un límite físico o económico. Solo disponemos de un recorte de madera de 10 × 8 cm.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Criterio de éxito: la prueba medible final. Colocar los 10 lápices y comprobar que encajan dentro del recorte.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Requisitos, restricciones y prueba medible de un portalápices">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Análisis de diseño · portalápices" />

              {/* Recorte base 10 x 8 cm */}
              <rect x={68} y={70} width={170} height={136} rx={4} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} strokeDasharray="5 3" />
              {beat >= 1 && (
                <g pointerEvents="none">
                  <DimLine x1={68} y1={70} x2={238} y2={70} label="máx. 10 cm" offset={-18} color={TPAL.warn} />
                  <DimLine x1={68} y1={206} x2={68} y2={70} label="8 cm" offset={-20} color={TPAL.warn} />
                </g>
              )}

              {/* Bloque 4x3 en madera 2.5D */}
              <IsoBlock
                x={68}
                y={74}
                w={168}
                h={126}
                dx={8}
                dy={-6}
                frontFill={`url(#${svgId}-wood)`}
                topFill={TPAL.woodLight}
                sideFill={TPAL.woodDark}
                stroke={TPAL.woodStroke}
              />

              {/* Agujeros y lápices entrando */}
              {Array.from({ length: 12 }, (_, idx) => {
                const c = idx % 4;
                const r = Math.floor(idx / 4);
                const hx = 89 + c * 42;
                const hy = 95 + r * 42;
                const showPencil = idx < 10 && (beat >= 2 || testPencils);
                const lift = q((1 - dropAnim) * 26);
                return (
                  <g key={idx} pointerEvents="none">
                    <circle cx={hx} cy={hy} r={10} fill="#8c5a22" stroke={TPAL.woodStroke} strokeWidth={1} />
                    {showPencil && (
                      <g transform={`translate(0 ${-lift})`} opacity={dropAnim}>
                        <rect x={hx - 3.5} y={hy - 16} width={7} height={15} rx={1} fill={idx % 2 === 0 ? "#eab308" : "#3b82f6"} stroke={TPAL.ink} strokeWidth={0.8} />
                        <polygon points={`${hx - 3.5},${hy - 16} ${hx},${hy - 22} ${hx + 3.5},${hy - 16}`} fill={TPAL.woodLight} stroke={TPAL.ink} strokeWidth={0.8} />
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Tarjetas laterales de concepto */}
              <rect x={264} y={66} width={190} height={48} rx={7} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.3} />
              <text x={276} y={85} fontSize={10} fontWeight={700} fill={TPAL.ok}>
                REQUISITO
              </text>
              <text x={276} y={102} fontSize={11} fontWeight={600} fill={TPAL.ink}>
                Sostener al menos 10 lápices
              </text>

              {beat >= 1 && (
                <g pointerEvents="none">
                  <rect x={264} y={124} width={190} height={48} rx={7} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.3} />
                  <text x={276} y={143} fontSize={10} fontWeight={700} fill={TPAL.warn}>
                    RESTRICCIÓN
                  </text>
                  <text x={276} y={160} fontSize={11} fontWeight={600} fill={TPAL.ink}>
                    Salir del recorte de 10 × 8 cm
                  </text>
                </g>
              )}

              {beat >= 2 && (
                <g pointerEvents="none">
                  <rect x={264} y={182} width={190} height={48} rx={7} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.3} />
                  <text x={276} y={201} fontSize={10} fontWeight={700} fill={TPAL.blueprint}>
                    CRITERIO DE ÉXITO
                  </text>
                  <text x={276} y={218} fontSize={11} fontWeight={600} fill={TPAL.ink}>
                    Prueba: 10 lápices encajados
                  </text>
                </g>
              )}

              <ToggleChip
                x={264}
                y={266}
                w={190}
                label={testPencils ? "Quitar lápices de prueba" : "Probar criterio (10 lápices)"}
                active={testPencils}
                color={TPAL.blueprint}
                ariaLabel="Probar el criterio de éxito metiendo 10 lápices"
                onClick={() => setTestPencils((v) => !v)}
              />
            </svg>
          </div>
        </div>
      </>
    );
  }

  const blockW = state.cols * CELL;
  const blockH = state.rows * CELL;
  const boardPxW = BOARD_W * PX;
  const boardPxH = BOARD_H * PX;
  const count = state.cols * state.rows;

  const setDims = (nextCols: number, nextRows: number) => {
    const c = Math.max(1, Math.min(6, nextCols));
    const r = Math.max(1, Math.min(5, nextRows));
    setState((s) => (s.cols === c && s.rows === r ? s : { cols: c, rows: r, checked: false }));
  };

  const localPoint = (e: PointerEvent<SVGGElement>) => {
    const svg = e.currentTarget.ownerSVGElement;
    const matrix = svg?.getScreenCTM?.();
    if (!svg || !matrix) return null;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    return pt.matrixTransform(matrix.inverse());
  };

  const dragCols = (e: PointerEvent<SVGGElement>) => {
    const pt = localPoint(e);
    if (!pt) return;
    setDims(Math.round((pt.x - BX) / CELL), state.rows);
  };

  const dragRows = (e: PointerEvent<SVGGElement>) => {
    const pt = localPoint(e);
    if (!pt) return;
    setDims(state.cols, Math.round((pt.y - BY) / CELL));
  };

  const dragBoth = (e: PointerEvent<SVGGElement>) => {
    const pt = localPoint(e);
    if (!pt) return;
    setDims(Math.round((pt.x - BX) / CELL), Math.round((pt.y - BY) / CELL));
  };

  const onColKey = (e: KeyboardEvent<SVGGElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    e.stopPropagation();
    setDims(state.cols + (e.key === "ArrowRight" ? 1 : -1), state.rows);
  };

  const onRowKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const delta = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
    setDims(state.cols, state.rows + delta);
  };

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Diseña el portalápices</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">El portalápices debe sostener al menos 10 lápices y salir de un recorte de madera de 10 × 8 cm. Cada agujero ocupa un cuadrado de 2,5 cm.</p>
          <p className="nb-caption">Arrastra los tiradores azul (columnas) y morado (filas) directamente sobre el bloque de madera, o usa la esquina CAD.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Banco CAD interactivo: dimensiona columnas y filas del portalápices">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Mesa de corte CAD · arrastra los bordes del bloque" />

            {/* Cotas del recorte disponible (10 × 8 cm) */}
            <DimLine x1={BX} y1={BY} x2={BX + boardPxW} y2={BY} label="recorte 10 cm" offset={-16} color={TPAL.muted} />
            <DimLine x1={BX} y1={BY + boardPxH} x2={BX} y2={BY} label="8 cm" offset={-24} color={TPAL.muted} />

            {/* Recorte de tablero disponible */}
            <rect x={BX} y={BY} width={boardPxW} height={boardPxH} rx={3} fill="#ffffff" stroke={TPAL.muted} strokeWidth={1.4} strokeDasharray="5 3" />

            {/* Bloque diseñado en madera 2.5D */}
            <IsoBlock
              x={BX}
              y={BY}
              w={blockW}
              h={blockH}
              dx={7}
              dy={-5}
              frontFill={ok ? `url(#${svgId}-wood)` : "#fee2e2"}
              topFill={ok ? TPAL.woodLight : "#fecaca"}
              sideFill={ok ? TPAL.woodDark : "#fca5a5"}
              stroke={solved ? TPAL.ok : ok ? TPAL.woodStroke : TPAL.warn}
              strokeWidth={solved ? 2 : 1.5}
            />

            {/* Rejilla de corte por agujero de 2,5 cm */}
            {Array.from({ length: state.cols - 1 }, (_, i) => (
              <line key={`vc-${i}`} x1={BX + (i + 1) * CELL} x2={BX + (i + 1) * CELL} y1={BY} y2={BY + blockH} stroke={TPAL.woodStroke} strokeOpacity={0.3} strokeDasharray="3 3" pointerEvents="none" />
            ))}
            {Array.from({ length: state.rows - 1 }, (_, i) => (
              <line key={`hr-${i}`} x1={BX} x2={BX + blockW} y1={BY + (i + 1) * CELL} y2={BY + (i + 1) * CELL} stroke={TPAL.woodStroke} strokeOpacity={0.3} strokeDasharray="3 3" pointerEvents="none" />
            ))}

            {/* Zona sobrante fuera del recorte */}
            {blockW > boardPxW && (
              <rect x={BX + boardPxW} y={BY} width={blockW - boardPxW} height={blockH} fill={`url(#${svgId}-warn-hatch)`} stroke={TPAL.warn} strokeWidth={1.3} pointerEvents="none" />
            )}
            {blockH > boardPxH && (
              <rect x={BX} y={BY + boardPxH} width={Math.min(blockW, boardPxW)} height={blockH - boardPxH} fill={`url(#${svgId}-warn-hatch)`} stroke={TPAL.warn} strokeWidth={1.3} pointerEvents="none" />
            )}

            {/* Taladros y lápices */}
            {holes.map(({ c, r }, idx) => (
              <PencilHole
                key={`${c}-${r}`}
                cx={BX + (c + 0.5) * CELL}
                cy={BY + (r + 0.5) * CELL}
                fit={(c + 1) * PITCH <= BOARD_W && (r + 1) * PITCH <= BOARD_H}
                index={idx}
              />
            ))}

            {/* Asa derecha: columnas */}
            <g
              role="button"
              tabIndex={0}
              aria-label={`columnas: ${state.cols}`}
              data-notebook-interactive="true"
              style={{ cursor: "ew-resize" }}
              onPointerDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                e.currentTarget.focus();
                e.currentTarget.setPointerCapture?.(e.pointerId);
                dragCols(e);
              }}
              onPointerMove={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                  e.preventDefault();
                  dragCols(e);
                }
              }}
              onPointerUp={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                  e.currentTarget.releasePointerCapture?.(e.pointerId);
                }
              }}
              onKeyDown={onColKey}
            >
              <rect x={q(BX + blockW - 14)} y={q(BY + 8)} width={28} height={q(Math.max(24, blockH - 16))} fill="transparent" />
              <rect x={q(BX + blockW - 5)} y={q(BY + blockH / 2 - 14)} width={10} height={28} rx={4} fill={TPAL.blueprint} stroke="#ffffff" strokeWidth={1.5} />
              <line x1={q(BX + blockW)} x2={q(BX + blockW)} y1={q(BY + blockH / 2 - 6)} y2={q(BY + blockH / 2 + 6)} stroke="#ffffff" strokeWidth={1.4} />
            </g>

            {/* Asa inferior: filas */}
            <g
              role="button"
              tabIndex={0}
              aria-label={`filas: ${state.rows}`}
              data-notebook-interactive="true"
              style={{ cursor: "ns-resize" }}
              onPointerDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                e.currentTarget.focus();
                e.currentTarget.setPointerCapture?.(e.pointerId);
                dragRows(e);
              }}
              onPointerMove={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                  e.preventDefault();
                  dragRows(e);
                }
              }}
              onPointerUp={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                  e.currentTarget.releasePointerCapture?.(e.pointerId);
                }
              }}
              onKeyDown={onRowKey}
            >
              <rect x={q(BX + 8)} y={q(BY + blockH - 14)} width={q(Math.max(24, blockW - 16))} height={28} fill="transparent" />
              <rect x={q(BX + blockW / 2 - 14)} y={q(BY + blockH - 5)} width={28} height={10} rx={4} fill={TPAL.accent} stroke="#ffffff" strokeWidth={1.5} />
              <line x1={q(BX + blockW / 2 - 6)} x2={q(BX + blockW / 2 + 6)} y1={q(BY + blockH)} y2={q(BY + blockH)} stroke="#ffffff" strokeWidth={1.4} />
            </g>

            {/* Asa esquina 2D CAD */}
            <g
              role="button"
              tabIndex={0}
              aria-label={`Redimensionar bloque (${state.cols} por ${state.rows})`}
              data-notebook-interactive="true"
              style={{ cursor: "nwse-resize" }}
              onPointerDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                e.currentTarget.focus();
                e.currentTarget.setPointerCapture?.(e.pointerId);
                dragBoth(e);
              }}
              onPointerMove={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                  e.preventDefault();
                  dragBoth(e);
                }
              }}
              onPointerUp={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                  e.currentTarget.releasePointerCapture?.(e.pointerId);
                }
              }}
              onKeyDown={onColKey}
            >
              <circle cx={q(BX + blockW)} cy={q(BY + blockH)} r={13} fill="transparent" />
              <circle cx={q(BX + blockW)} cy={q(BY + blockH)} r={6.5} fill={TPAL.ink} stroke="#ffffff" strokeWidth={1.6} />
            </g>

            {/* Panel lateral de telemetría en vivo */}
            <rect x={346} y={46} width={116} height={180} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.1} />
            <text x={358} y={66} fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
              TELEMETRÍA CAD
            </text>
            <Badge x={404} y={90} text={`${state.cols} col × ${state.rows} fil`} tone="blue" w={98} />
            <Badge
              x={404}
              y={120}
              text={`${count} / ${NEEDED} lápices`}
              tone={count >= NEEDED ? "ok" : "neutral"}
              w={98}
            />
            <Badge
              x={404}
              y={150}
              text={`${num(state.cols * PITCH, 1)} × ${num(state.rows * PITCH, 1)} cm`}
              tone={ok ? "ok" : "warn"}
              w={98}
            />
            <text x={404} y={182} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ok ? TPAL.ok : TPAL.warn}>
              {ok ? "✓ Cabe en recorte" : "✕ Se sale del recorte"}
            </text>
            <text x={404} y={204} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
              {count >= NEEDED ? "✓ Requisito ≥ 10" : `Faltan ${NEEDED - count} lápices`}
            </text>

            {/* Leyenda inferior de controles */}
            <Badge x={24} y={294} text="Azul: columnas · Morado: filas · Esquina: ambos" tone="neutral" anchor="start" />
          </svg>
        </div>
      </div>
    </>
  );
}
