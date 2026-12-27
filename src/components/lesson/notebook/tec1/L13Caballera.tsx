"use client";

import type { KeyboardEvent, PointerEvent } from "react";
import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { useTween } from "../tween";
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

/** Tecnología 1.º ESO · 02 Expresión y comunicación gráfica · 6. Perspectiva caballera. */

/** Reto: caja de 60 × 40 mm de frente y 50 mm de fondo. En caballera, fondo a 45° y reducido a la mitad: 25 mm. */
export const FRONT_W = 60;
export const FRONT_H = 40;
export const DEPTH = 50;

type State = { deg: number; depth: number; checked: boolean };
const INITIAL: State = { deg: 0, depth: 0, checked: false };
const pick = (v: unknown, step: number, hi: number) => (typeof v === "number" && Number.isInteger(v) && v % step === 0 && v >= 0 && v <= hi ? v : 0);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { deg: pick(s.deg, 15, 90), depth: pick(s.depth, 5, 50), checked: s.checked === true };
};

export function checkCavalier(deg: number, depth: number) {
  const angleOk = deg === 45;
  const depthOk = depth === DEPTH / 2;
  if (angleOk && depthOk) return { ok: true, message: "Conseguido: frente en verdadera magnitud, fondo a 45° y reducido a la mitad, 50 · 0,5 = 25 mm." };
  if (!angleOk && depthOk) return { ok: false, message: `El fondo mide bien, pero va a ${deg}°. El ángulo habitual de la caballera es 45°.` };
  if (depth === DEPTH) return { ok: false, message: "Con los 50 mm completos la caja parece demasiado alargada: en caballera el fondo se reduce a la mitad." };
  return { ok: false, message: `Fondo dibujado: ${depth} mm a ${deg}°. Tiene que ser la mitad de 50 mm, a 45°.` };
}

/** Caja del reto: 2 px por mm, cara frontal con esquina inferior izquierda en O. */
const K = 1.95;
const O = { x: 120, y: 204 };

function CavalierBox({
  deg,
  depth,
  frontFill,
  topFill,
  sideFill,
  stroke = TPAL.ink,
}: {
  deg: number;
  depth: number;
  frontFill: string;
  topFill: string;
  sideFill: string;
  stroke?: string;
}) {
  const t = (deg * Math.PI) / 180;
  const dx = q(depth * K * Math.cos(t));
  const dy = q(-depth * K * Math.sin(t));
  const w = q(FRONT_W * K);
  const h = q(FRONT_H * K);
  const f: [number, number][] = [
    [O.x, O.y],
    [q(O.x + w), O.y],
    [q(O.x + w), q(O.y - h)],
    [O.x, q(O.y - h)],
  ];
  const b: [number, number][] = f.map(([x, y]) => [q(x + dx), q(y + dy)]);
  const pts = (arr: [number, number][]) => arr.map((p) => p.join(",")).join(" ");

  return (
    <g pointerEvents="none">
      {/* Aristas ocultas */}
      <line x1={b[0][0]} y1={b[0][1]} x2={b[1][0]} y2={b[1][1]} stroke={TPAL.muted} strokeDasharray="4 3" strokeWidth={1.1} />
      <line x1={b[0][0]} y1={b[0][1]} x2={b[3][0]} y2={b[3][1]} stroke={TPAL.muted} strokeDasharray="4 3" strokeWidth={1.1} />
      <line x1={f[0][0]} y1={f[0][1]} x2={b[0][0]} y2={b[0][1]} stroke={TPAL.muted} strokeDasharray="4 3" strokeWidth={1.1} />
      {/* Caras visibles */}
      <polygon points={pts([f[3], f[2], b[2], b[3]])} fill={topFill} stroke={stroke} strokeWidth={1.5} strokeLinejoin="round" />
      <polygon points={pts([f[1], b[1], b[2], f[2]])} fill={sideFill} stroke={stroke} strokeWidth={1.5} strokeLinejoin="round" />
      <polygon points={pts(f)} fill={frontFill} stroke={stroke} strokeWidth={2} strokeLinejoin="round" />
    </g>
  );
}

export default function L13Caballera() {
  const svgId = useTecId();
  const [state, setState] = useNotebookState("tec1-13", INITIAL, validate);
  const [noReduction, setNoReduction] = useState(false);

  const result = state.checked ? checkCavalier(state.deg, state.depth) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La cara frontal no se deforma",
      beats: 2,
      tutor: {
        say: ["La perspectiva dibuja la pieza en volumen, en una sola imagen. La caballera es la más sencilla."],
        doubts: [{ id: "frente", label: "¿Qué cara pongo de frente?", message: "La más complicada, por ejemplo la que tiene agujeros: en la frontal un círculo sigue siendo un círculo." }],
      },
    },
    {
      title: "Fondo a 45° y a la mitad",
      beats: 3,
      tutor: {
        say: ["Las aristas de fondo se dibujan inclinadas, normalmente a 45°, y su medida se reduce a la mitad."],
        doubts: [{ id: "otros", label: "¿Solo se usa 45°?", message: "También 30° o 60°. Lo importante es usar el mismo ángulo en todas las aristas de fondo." }],
      },
    },
    {
      title: "Dibuja la caja",
      done: solved,
      tutor: {
        say: ["Arrastra el vértice trasero de la caja o ajusta ángulo y fondo en los rieles."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Coeficiente de reducción 0,5: 50 mm de fondo se dibujan como 25 mm." }],
      },
    },
  ];

  const resetAll = () => {
    setNoReduction(false);
    setState(INITIAL);
  };

  return (
    <Notebook lessonId="tec1-13" title="Perspectiva caballera" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L13Body
          svgId={svgId}
          page={page}
          beat={beat}
          state={state}
          setState={setState}
          result={result}
          solved={solved}
          noReduction={noReduction}
          setNoReduction={setNoReduction}
        />
      )}
    </Notebook>
  );
}

function L13Body({
  svgId,
  page,
  beat,
  state,
  setState,
  result,
  solved,
  noReduction,
  setNoReduction,
}: {
  svgId: string;
  page: number;
  beat: number;
  state: State;
  setState: (updater: State | ((prev: State) => State)) => void;
  result: { ok: boolean; message: string } | null;
  solved: boolean;
  noReduction: boolean;
  setNoReduction: (v: boolean | ((p: boolean) => boolean)) => void;
}) {
  const extrude = useTween(page === 0 ? (beat >= 1 ? 25 : 0) : noReduction ? 50 : 25, `${page}-${beat}-${noReduction}`);

  if (page === 0) {
    return (
      <>
        <PageHeading eyebrow="Explicar; verdadera magnitud de frente">La cara frontal no se deforma</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Las vistas separan el objeto en planos. La perspectiva muestra las tres dimensiones juntas en una única imagen.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>En caballera, la cara frontal mantiene sus medidas y ángulos reales: un círculo frontal se dibuja con compás como círculo perfecto.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Caja en perspectiva caballera con taladro circular perfecto en la cara frontal">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Cara frontal en verdadera magnitud" />

              <CavalierBox
                deg={45}
                depth={q(extrude)}
                frontFill={`url(#${svgId}-wood)`}
                topFill={TPAL.woodLight}
                sideFill={TPAL.woodDark}
                stroke={TPAL.woodStroke}
              />
              <circle cx={q(O.x + (FRONT_W * K) / 2)} cy={q(O.y - (FRONT_H * K) / 2)} r={22} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.8} />
              <line x1={q(O.x + (FRONT_W * K) / 2)} x2={q(O.x + (FRONT_W * K) / 2)} y1={q(O.y - (FRONT_H * K) / 2 - 28)} y2={q(O.y - (FRONT_H * K) / 2 + 28)} stroke={TPAL.blueprint} strokeWidth={0.8} strokeDasharray="4 2 1 2" />
              <line x1={q(O.x + (FRONT_W * K) / 2 - 28)} x2={q(O.x + (FRONT_W * K) / 2 + 28)} y1={q(O.y - (FRONT_H * K) / 2)} y2={q(O.y - (FRONT_H * K) / 2)} stroke={TPAL.blueprint} strokeWidth={0.8} strokeDasharray="4 2 1 2" />

              <DimLine x1={O.x} y1={O.y} x2={q(O.x + FRONT_W * K)} y2={O.y} label="60" offset={-18} color={TPAL.blueprint} />
              <DimLine x1={O.x} y1={O.y} x2={O.x} y2={q(O.y - FRONT_H * K)} label="40" offset={20} color={TPAL.blueprint} />

              {beat >= 1 && <Badge x={360} y={136} text="Círculo frontal sin deformar" tone="ok" />}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    return (
      <>
        <PageHeading eyebrow="Explicar; coeficiente de reducción 0,5">Fondo a 45° y a la mitad</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Primero se traza la cara frontal en verdadera magnitud.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Desde cada vértice salen las líneas de profundidad, paralelas y a 45°.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Se miden a la mitad (coeficiente 0,5) y se cierra la cara trasera con las aristas ocultas en discontinuo.</p>
              <Note tone="blue">Sin reducir, la pieza parecería estirada de forma antinatural.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Construcción de caja en caballera y comparación de reducción 0,5 frente a 1,0">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Trazado del fondo · compara sin reducir" />

              {beat === 0 && (
                <CavalierBox
                  deg={45}
                  depth={0}
                  frontFill={`url(#${svgId}-steel)`}
                  topFill={TPAL.steelLight}
                  sideFill={TPAL.steelDark}
                />
              )}
              {beat === 1 && (
                <g pointerEvents="none">
                  <CavalierBox
                    deg={45}
                    depth={0}
                    frontFill={`url(#${svgId}-steel)`}
                    topFill={TPAL.steelLight}
                    sideFill={TPAL.steelDark}
                  />
                  {[
                    [O.x, O.y - FRONT_H * K],
                    [O.x + FRONT_W * K, O.y - FRONT_H * K],
                    [O.x + FRONT_W * K, O.y],
                  ].map(([x, y]) => (
                    <line key={`${x}-${y}`} x1={x} y1={y} x2={q(x + 68)} y2={q(y - 68)} stroke={TPAL.warn} strokeWidth={1.6} strokeDasharray="5 3" />
                  ))}
                  <Badge x={364} y={118} text="Aristas paralelas a 45°" tone="warn" />
                </g>
              )}
              {beat >= 2 && (
                <g>
                  <CavalierBox
                    deg={45}
                    depth={q(extrude)}
                    frontFill={noReduction ? TPAL.warnSoft : `url(#${svgId}-steel)`}
                    topFill={noReduction ? "#fed7aa" : TPAL.steelLight}
                    sideFill={noReduction ? "#fdba74" : TPAL.steelDark}
                    stroke={noReduction ? TPAL.warn : TPAL.ink}
                  />
                  <ToggleChip
                    x={24}
                    y={274}
                    w={210}
                    label={noReduction ? "Con reducción 0,5 (25 mm)" : "Comparar sin reducir 1,0 (50 mm)"}
                    active={noReduction}
                    color={TPAL.warn}
                    ariaLabel="Comparar fondo reducido a 25 mm frente a 50 mm sin reducir"
                    onClick={() => setNoReduction((v) => !v)}
                  />
                  <Badge
                    x={456}
                    y={286}
                    text={noReduction ? "Sin reducir: parece estirada" : "Reducción 0,5 → 25 mm"}
                    tone={noReduction ? "warn" : "ok"}
                    anchor="end"
                  />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const rad = (state.deg * Math.PI) / 180;
  const fx = q(O.x + FRONT_W * K);
  const fy = q(O.y - FRONT_H * K);
  const hx = q(fx + state.depth * K * Math.cos(rad));
  const hy = q(fy - state.depth * K * Math.sin(rad));

  const dragVertex = (e: PointerEvent<SVGGElement>) => {
    const svg = e.currentTarget.ownerSVGElement;
    const matrix = svg?.getScreenCTM?.();
    if (!svg || !matrix) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const local = pt.matrixTransform(matrix.inverse());
    const dx = Math.max(0, local.x - fx);
    const dy = Math.max(0, fy - local.y);
    const rawDeg = dx === 0 && dy === 0 ? 45 : (Math.atan2(dy, dx) * 180) / Math.PI;
    const deg = Math.max(0, Math.min(90, Math.round(rawDeg / 15) * 15));
    const depth = Math.max(0, Math.min(50, Math.round(Math.hypot(dx, dy) / K / 5) * 5));
    setState((s) => (s.deg === deg && s.depth === depth ? s : { deg, depth, checked: false }));
  };

  const changeDeg = (next: number) => {
    const clamped = Math.max(0, Math.min(90, Math.round(next / 15) * 15));
    setState((s) => (s.deg === clamped ? s : { ...s, deg: clamped, checked: false }));
  };
  const changeDepth = (next: number) => {
    const clamped = Math.max(0, Math.min(50, Math.round(next / 5) * 5));
    setState((s) => (s.depth === clamped ? s : { ...s, depth: clamped, checked: false }));
  };
  const onDegKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 15 : -15;
    changeDeg(state.deg + dir);
  };
  const onDepthKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 5 : -5;
    changeDepth(state.depth + dir);
  };

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Dibuja la caja</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Una caja mide 60 × 40 mm de frente y 50 mm de fondo. Ajusta las aristas de fondo para dibujarla en perspectiva caballera.</p>
          <p className="nb-caption">Arrastra el vértice trasero de la caja o ajusta ángulo y longitud con − / +.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Caja interactiva en perspectiva caballera">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Caballera · arrastra vértice" />

            {/* Pastilla de estado arriba a la derecha */}
            <g pointerEvents="none">
              <rect
                x={238}
                y={15}
                width={224}
                height={20}
                rx={5}
                fill={solved ? TPAL.okSoft : TPAL.blueprintSoft}
                stroke={solved ? TPAL.ok : TPAL.blueprint}
                strokeWidth={1.2}
              />
              <text
                x={350}
                y={28.5}
                textAnchor="middle"
                fontSize={9.5}
                fontWeight={700}
                fill={solved ? TPAL.ok : TPAL.blueprintDark}
              >
                {`Fondo 50 mm · Dibujo: ${state.depth} mm a ${state.deg}°`}
              </text>
            </g>

            {/* Ejes de referencia */}
            <line x1={fx} x2={fx + 100} y1={fy} y2={fy} stroke={TPAL.panelBorder} strokeDasharray="3 3" />
            <line x1={fx} x2={fx} y1={fy} y2={fy - 90} stroke={TPAL.panelBorder} strokeDasharray="3 3" />

            <CavalierBox
              deg={state.deg}
              depth={state.depth}
              frontFill={solved ? TPAL.okSoft : `url(#${svgId}-wood)`}
              topFill={solved ? "#bbf7d0" : TPAL.woodLight}
              sideFill={solved ? "#86efac" : TPAL.woodDark}
              stroke={solved ? TPAL.ok : TPAL.woodStroke}
            />

            <text x={q(O.x + (FRONT_W * K) / 2)} y={O.y + 15} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={TPAL.muted}>
              60 mm
            </text>
            <text x={O.x - 8} y={q(O.y - (FRONT_H * K) / 2 + 4)} textAnchor="end" fontSize={10.5} fontWeight={600} fill={TPAL.muted}>
              40 mm
            </text>

            {/* Vértice trasero arrastrable directamente en 3D */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Arrastrar vértice trasero de profundidad"
              data-notebook-interactive="true"
              style={{ cursor: "grab" }}
              onPointerDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                e.currentTarget.focus();
                e.currentTarget.setPointerCapture?.(e.pointerId);
                dragVertex(e);
              }}
              onPointerMove={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                  e.preventDefault();
                  dragVertex(e);
                }
              }}
              onPointerUp={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) e.currentTarget.releasePointerCapture?.(e.pointerId);
              }}
            >
              <circle cx={hx} cy={hy} r={14} fill="transparent" />
              <circle cx={hx} cy={hy} r={6} fill={solved ? TPAL.ok : TPAL.accent} stroke="#ffffff" strokeWidth={1.6} />
            </g>

            {/* Mando izquierdo: ÁNGULO DEL FONDO */}
            <g>
              <rect x={20} y={258} width={206} height={42} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <text x={123} y={270} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={TPAL.muted} pointerEvents="none">
                ÁNGULO DEL FONDO
              </text>
              <g
                role="button"
                tabIndex={state.deg > 0 ? 0 : -1}
                aria-label="Reducir ángulo del fondo 15 grados"
                aria-disabled={state.deg <= 0}
                data-notebook-interactive="true"
                style={{ cursor: state.deg > 0 ? "pointer" : "default", opacity: state.deg > 0 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.deg > 0) changeDeg(state.deg - 15);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.deg > 0) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeDeg(state.deg - 15);
                  }
                }}
              >
                <rect x={30} y={274} width={54} height={22} rx={5} fill="#f8fafc" stroke={TPAL.accent} strokeWidth={1.2} />
                <text x={57} y={288.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  − 15°
                </text>
              </g>
              <g
                role="button"
                tabIndex={0}
                aria-label={`ángulo del fondo: ${state.deg}°`}
                data-notebook-interactive="true"
                style={{ cursor: "ew-resize" }}
                onKeyDown={onDegKey}
              >
                <rect x={90} y={274} width={66} height={22} rx={5} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1.3} />
                <text x={123} y={288.5} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                  {`${state.deg}°`}
                </text>
              </g>
              <g
                role="button"
                tabIndex={state.deg < 90 ? 0 : -1}
                aria-label="Aumentar ángulo del fondo 15 grados"
                aria-disabled={state.deg >= 90}
                data-notebook-interactive="true"
                style={{ cursor: state.deg < 90 ? "pointer" : "default", opacity: state.deg < 90 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.deg < 90) changeDeg(state.deg + 15);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.deg < 90) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeDeg(state.deg + 15);
                  }
                }}
              >
                <rect x={162} y={274} width={54} height={22} rx={5} fill="#f8fafc" stroke={TPAL.accent} strokeWidth={1.2} />
                <text x={189} y={288.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  + 15°
                </text>
              </g>
            </g>

            {/* Mando derecho: FONDO DIBUJADO */}
            <g>
              <rect x={242} y={258} width={218} height={42} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <text x={351} y={270} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={TPAL.muted} pointerEvents="none">
                FONDO DIBUJADO
              </text>
              <g
                role="button"
                tabIndex={state.depth > 0 ? 0 : -1}
                aria-label="Reducir fondo dibujado 5 mm"
                aria-disabled={state.depth <= 0}
                data-notebook-interactive="true"
                style={{ cursor: state.depth > 0 ? "pointer" : "default", opacity: state.depth > 0 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.depth > 0) changeDepth(state.depth - 5);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.depth > 0) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeDepth(state.depth - 5);
                  }
                }}
              >
                <rect x={252} y={274} width={56} height={22} rx={5} fill="#f8fafc" stroke={TPAL.warn} strokeWidth={1.2} />
                <text x={280} y={288.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.warn} pointerEvents="none">
                  − 5
                </text>
              </g>
              <g
                role="button"
                tabIndex={0}
                aria-label={`fondo dibujado: ${state.depth} mm`}
                data-notebook-interactive="true"
                style={{ cursor: "ew-resize" }}
                onKeyDown={onDepthKey}
              >
                <rect x={314} y={274} width={74} height={22} rx={5} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.3} />
                <text x={351} y={288.5} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
                  {`${state.depth} mm`}
                </text>
              </g>
              <g
                role="button"
                tabIndex={state.depth < 50 ? 0 : -1}
                aria-label="Aumentar fondo dibujado 5 mm"
                aria-disabled={state.depth >= 50}
                data-notebook-interactive="true"
                style={{ cursor: state.depth < 50 ? "pointer" : "default", opacity: state.depth < 50 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.depth < 50) changeDepth(state.depth + 5);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.depth < 50) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeDepth(state.depth + 5);
                  }
                }}
              >
                <rect x={394} y={274} width={56} height={22} rx={5} fill="#f8fafc" stroke={TPAL.warn} strokeWidth={1.2} />
                <text x={422} y={288.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.warn} pointerEvents="none">
                  + 5
                </text>
              </g>
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}
