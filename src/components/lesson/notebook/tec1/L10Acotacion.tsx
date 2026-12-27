"use client";

import type { KeyboardEvent, PointerEvent } from "react";
import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { arrowHeadPath } from "../kit";
import {
  Badge,
  CadBackdrop,
  DimLine,
  q,
  TecDefs,
  ToggleChip,
  TPAL,
  useTecId,
} from "./dibujo-tec";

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

/** Pieza del reto: 2,5 px por mm. */
const K = 2.5;
const X0 = 115;
const BOTTOM = 148;
const ROW = 26;
const XS = (mm: number) => q(X0 + mm * K);

function DimLineAt({
  x1,
  x2,
  y,
  label,
  color,
}: {
  x1: number;
  x2: number;
  y: number;
  label: string;
  color: string;
}) {
  const mx = q((x1 + x2) / 2);
  const w = Math.max(26, label.length * 6.5 + 10);
  return (
    <g pointerEvents="none">
      <line x1={x1} x2={x2} y1={y} y2={y} stroke={color} strokeWidth={1.6} />
      <path d={arrowHeadPath(x2, y, x1, y, 7.5, 0.45)} fill={color} />
      <path d={arrowHeadPath(x1, y, x2, y, 7.5, 0.45)} fill={color} />
      <rect x={q(mx - w / 2)} y={q(y - 9)} width={w} height={18} rx={4} fill="#ffffff" stroke={color} strokeWidth={0.9} />
      <text x={mx} y={q(y + 3.5)} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={color}>
        {label}
      </text>
    </g>
  );
}

export default function L10Acotacion() {
  const svgId = useTecId();
  const [state, setState] = useNotebookState("tec1-10", INITIAL, validate);
  const [showErrorExample, setShowErrorExample] = useState(false);

  const result = state.checked ? checkDims(state.d30, state.d100) : null;
  const solved = result?.ok === true;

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
        say: ["Arrastra los tiradores de cada línea de cota debajo de la pieza siguiendo las normas."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Ninguna sobre la arista, cada una en su renglón, y la pequeña más cerca de la pieza." }],
      },
    },
  ];

  const resetAll = () => {
    setShowErrorExample(false);
    setState(INITIAL);
  };

  return (
    <Notebook lessonId="tec1-10" title="Acotación de piezas" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L10Body
          svgId={svgId}
          page={page}
          beat={beat}
          state={state}
          setState={setState}
          result={result}
          solved={solved}
          showErrorExample={showErrorExample}
          setShowErrorExample={setShowErrorExample}
        />
      )}
    </Notebook>
  );
}

function L10Body({
  svgId,
  page,
  beat,
  state,
  setState,
  result,
  solved,
  showErrorExample,
  setShowErrorExample,
}: {
  svgId: string;
  page: number;
  beat: number;
  state: State;
  setState: (updater: State | ((prev: State) => State)) => void;
  result: { ok: boolean; message: string } | null;
  solved: boolean;
  showErrorExample: boolean;
  setShowErrorExample: (v: boolean | ((p: boolean) => boolean)) => void;
}) {
  const piece = `M${XS(0)},${BOTTOM} L${XS(0)},${q(BOTTOM - 40 * K)} L${XS(30)},${q(BOTTOM - 40 * K)} L${XS(30)},${q(BOTTOM - 20 * K)} L${XS(100)},${q(BOTTOM - 20 * K)} L${XS(100)},${BOTTOM} Z`;

  if (page === 0) {
    return (
      <>
        <PageHeading eyebrow="Explicar; auxiliares, línea de cota y cifra">Elementos de una cota</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Las líneas auxiliares salen del contorno (con una pequeña separación) y marcan dónde empieza y acaba la medida.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>La línea de cota, fina y con flechas, va entre las auxiliares y paralela a la arista que mide.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>La cifra se coloca centrada encima con la medida real en milímetros.</p>
              <Note tone="blue">Ø delante de un diámetro, R delante de un radio.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Placa de acero mecanizada con líneas auxiliares, línea de cota, cifra y diámetro">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Anatomía de una cota normalizada (mm)" />

              {/* Pieza de acero */}
              <rect x={116} y={74} width={248} height={110} rx={3} fill={`url(#${svgId}-steel)`} stroke={TPAL.ink} strokeWidth={2} />

              {/* Taladro con ejes trazo-punto */}
              {beat >= 2 && (
                <g pointerEvents="none">
                  <circle cx={240} cy={129} r={26} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.8} />
                  <line x1={240} x2={240} y1={94} y2={164} stroke={TPAL.blueprint} strokeWidth={0.9} strokeDasharray="5 2 1 2" />
                  <line x1={205} x2={275} y1={129} y2={129} stroke={TPAL.blueprint} strokeWidth={0.9} strokeDasharray="5 2 1 2" />
                  <line x1={258} y1={111} x2={292} y2={86} stroke={TPAL.ok} strokeWidth={1.4} />
                  <Badge x={318} y={86} text="Ø 20" tone="ok" />
                </g>
              )}

              {/* Líneas auxiliares */}
              <line x1={116} x2={116} y1={188} y2={236} stroke={TPAL.blueprint} strokeWidth={beat === 0 ? 2 : 1.1} />
              <line x1={364} x2={364} y1={188} y2={236} stroke={TPAL.blueprint} strokeWidth={beat === 0 ? 2 : 1.1} />
              <Badge x={72} y={214} text="auxiliar" tone="blue" />

              {/* Línea de cota y cifra */}
              {beat >= 1 && (
                <g pointerEvents="none">
                  <DimLineAt x1={116} x2={364} y={226} label={beat >= 2 ? "100" : "cota"} color={beat === 1 ? TPAL.warn : TPAL.ink} />
                  <Badge x={240} y={268} text={beat >= 2 ? "Cifra centrada en mm (sin escribir «mm»)" : "Línea de cota paralela con flechas"} tone={beat >= 2 ? "ok" : "warn"} />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const r30 = showErrorExample ? 2 : 1;
    const r100 = showErrorExample ? 1 : 2;
    const ySmall = BOTTOM + r30 * 28;
    const yBig = BOTTOM + r100 * 28;

    return (
      <>
        <PageHeading eyebrow="Explicar; cotas claras y sin repetir">Normas de acotación</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Las cotas van fuera de la pieza para no ensuciar el contorno con líneas.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Las cotas pequeñas van más cerca de la pieza y las grandes más lejos: así las auxiliares no cruzan ninguna línea de cota.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>No se repiten medidas: si están 30 y 100, la de 70 sobra porque se obtiene restando.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación entre acotación correcta y cruce de líneas">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Normas de orden · prueba el error de cruce" />

              <path d={piece} fill={`url(#${svgId}-steel)`} stroke={TPAL.ink} strokeWidth={2.1} />

              {/* Auxiliares */}
              <line x1={XS(0)} x2={XS(0)} y1={BOTTOM + 4} y2={Math.max(ySmall, yBig) + 8} stroke={TPAL.muted} strokeWidth={1} />
              <line x1={XS(30)} x2={XS(30)} y1={BOTTOM + 4} y2={ySmall + 8} stroke={showErrorExample ? TPAL.warn : TPAL.muted} strokeWidth={showErrorExample ? 1.8 : 1} />
              <line x1={XS(100)} x2={XS(100)} y1={BOTTOM + 4} y2={yBig + 8} stroke={TPAL.muted} strokeWidth={1} />

              <DimLineAt x1={XS(0)} x2={XS(100)} y={yBig} label="100" color={showErrorExample ? TPAL.warn : TPAL.ink} />
              {beat >= 1 && <DimLineAt x1={XS(0)} x2={XS(30)} y={ySmall} label="30" color={showErrorExample ? TPAL.warn : TPAL.ok} />}

              {showErrorExample && beat >= 1 && (
                <g pointerEvents="none">
                  <circle cx={XS(30)} cy={yBig} r={7} fill="none" stroke={TPAL.warn} strokeWidth={2} />
                  <Badge x={360} y={76} text="✕ Cruce prohibido" tone="warn" />
                </g>
              )}

              {beat >= 2 && !showErrorExample && (
                <g pointerEvents="none">
                  <DimLineAt x1={XS(30)} x2={XS(100)} y={ySmall} label="70" color={TPAL.blueprint} />
                  <line x1={XS(58)} x2={XS(72)} y1={ySmall - 11} y2={ySmall + 11} stroke={TPAL.warn} strokeWidth={2.2} />
                  <Badge x={XS(100) + 52} y={ySmall} text="sobra" tone="warn" />
                </g>
              )}

              {beat >= 1 && (
                <ToggleChip
                  x={24}
                  y={274}
                  w={196}
                  label={showErrorExample ? "Ver orden correcto" : "Simular error de cruce"}
                  active={showErrorExample}
                  color={TPAL.warn}
                  ariaLabel="Alternar entre acotación correcta y error de cruce"
                  onClick={() => setShowErrorExample((v) => !v)}
                />
              )}
              <Badge x={456} y={286} text={showErrorExample ? "30 más lejos que 100 → cruza" : "Pequeña cerca · grande lejos"} tone={showErrorExample ? "warn" : "ok"} anchor="end" />
            </svg>
          </div>
        </div>
      </>
    );
  }

  const y30 = BOTTOM + state.d30 * ROW;
  const y100 = BOTTOM + state.d100 * ROW;
  const crossing = state.d30 > state.d100 && state.d100 > 0;
  const overlapping = state.d30 === state.d100;
  const onEdge = state.d30 === 0 || state.d100 === 0;

  const setRow = (which: "d30" | "d100", row: number) => {
    const clamped = Math.max(0, Math.min(4, row));
    setState((s) => (s[which] === clamped ? s : { ...s, [which]: clamped, checked: false }));
  };

  const dragRow = (which: "d30" | "d100") => (e: PointerEvent<SVGGElement>) => {
    const svg = e.currentTarget.ownerSVGElement;
    const matrix = svg?.getScreenCTM?.();
    if (!svg || !matrix) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const local = pt.matrixTransform(matrix.inverse());
    setRow(which, Math.round((local.y - BOTTOM) / ROW));
  };

  const onRowKey = (which: "d30" | "d100") => (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const delta = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
    setRow(which, state[which] + delta);
  };

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Coloca las cotas</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Debajo de la pieza van dos cotas: la del escalón, 30 mm, y la del largo total, 100 mm. Colócalas siguiendo las normas.</p>
          <p className="nb-caption">Arrastra verticalmente las dos líneas de cota (naranja 30, morada 100) hasta sus renglones.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pieza escalonada con cotas arrastrables de 30 y 100 mm">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Renglones de acotación · arrastra cada cota" />

            {/* Guías horizontales de los renglones 1..4 */}
            {[1, 2, 3, 4].map((r) => (
              <g key={r} pointerEvents="none">
                <line x1={82} x2={394} y1={BOTTOM + r * ROW} y2={BOTTOM + r * ROW} stroke={TPAL.panelBorder} strokeWidth={0.8} strokeDasharray="3 3" />
                <text x={72} y={BOTTOM + r * ROW + 3.5} textAnchor="end" fontSize={9.5} fill={TPAL.muted}>
                  {`R${r}`}
                </text>
              </g>
            ))}
            <text x={72} y={BOTTOM + 3.5} textAnchor="end" fontSize={9.5} fill={onEdge ? TPAL.warn : TPAL.muted}>
              arista
            </text>

            {/* Pieza mecanizada */}
            <path d={piece} fill={`url(#${svgId}-steel)`} stroke={TPAL.ink} strokeWidth={2.2} />
            <DimLine x1={XS(0)} y1={BOTTOM} x2={XS(0)} y2={q(BOTTOM - 40 * K)} label="40" offset={22} color={TPAL.muted} />

            {/* Líneas auxiliares dinámicas */}
            <line x1={XS(0)} x2={XS(0)} y1={BOTTOM + 3} y2={Math.max(y30, y100) + 8} stroke={TPAL.steelStroke} strokeWidth={1} />
            <line x1={XS(30)} x2={XS(30)} y1={BOTTOM + 3} y2={y30 + 8} stroke={crossing ? TPAL.warn : TPAL.steelStroke} strokeWidth={crossing ? 2 : 1} />
            <line x1={XS(100)} x2={XS(100)} y1={BOTTOM + 3} y2={y100 + 8} stroke={TPAL.steelStroke} strokeWidth={1} />

            {/* Cotas */}
            <DimLineAt x1={XS(0)} x2={XS(100)} y={y100} label="100" color={solved ? TPAL.ok : TPAL.accent} />
            <DimLineAt x1={XS(0)} x2={XS(30)} y={y30} label="30" color={solved ? TPAL.ok : TPAL.warn} />

            {/* Indicador de cruce exacto */}
            {crossing && (
              <g pointerEvents="none">
                <circle cx={XS(30)} cy={y100} r={7.5} fill="none" stroke={TPAL.warn} strokeWidth={2.2} />
                <Badge x={454} y={50} text="✕ Cruce en auxiliar de 30" tone="warn" anchor="end" />
              </g>
            )}
            {!crossing && overlapping && (
              <Badge x={454} y={50} text="✕ Se pisan en el mismo renglón" tone="warn" anchor="end" />
            )}
            {!crossing && !overlapping && onEdge && (
              <Badge x={454} y={50} text="✕ Saca la cota de la arista" tone="warn" anchor="end" />
            )}
            {!crossing && !overlapping && !onEdge && (
              <Badge x={454} y={50} text="✓ Normas correctas" tone="ok" anchor="end" />
            )}

            {/* Tirador de cota 30 */}
            <g
              role="button"
              tabIndex={0}
              aria-label={`cota de 30: ${state.d30}`}
              data-notebook-interactive="true"
              style={{ cursor: "ns-resize" }}
              onPointerDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                e.currentTarget.focus();
                e.currentTarget.setPointerCapture?.(e.pointerId);
                dragRow("d30")(e);
              }}
              onPointerMove={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                  e.preventDefault();
                  dragRow("d30")(e);
                }
              }}
              onPointerUp={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) e.currentTarget.releasePointerCapture?.(e.pointerId);
              }}
              onKeyDown={onRowKey("d30")}
            >
              <rect x={XS(4)} y={y30 - 12} width={XS(26) - XS(4)} height={24} fill="transparent" />
              <circle cx={XS(26)} cy={y30} r={6} fill={solved ? TPAL.ok : TPAL.warn} stroke="#ffffff" strokeWidth={1.6} />
            </g>

            {/* Tirador de cota 100 */}
            <g
              role="button"
              tabIndex={0}
              aria-label={`cota de 100: ${state.d100}`}
              data-notebook-interactive="true"
              style={{ cursor: "ns-resize" }}
              onPointerDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                e.currentTarget.focus();
                e.currentTarget.setPointerCapture?.(e.pointerId);
                dragRow("d100")(e);
              }}
              onPointerMove={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                  e.preventDefault();
                  dragRow("d100")(e);
                }
              }}
              onPointerUp={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) e.currentTarget.releasePointerCapture?.(e.pointerId);
              }}
              onKeyDown={onRowKey("d100")}
            >
              <rect x={XS(62)} y={y100 - 12} width={XS(96) - XS(62)} height={24} fill="transparent" />
              <circle cx={XS(82)} cy={y100} r={6} fill={solved ? TPAL.ok : TPAL.accent} stroke="#ffffff" strokeWidth={1.6} />
            </g>

            <Badge x={240} y={288} text={`Renglón cota 30: ${state.d30} · cota 100: ${state.d100}`} tone="neutral" />
          </svg>
        </div>
      </div>
    </>
  );
}
