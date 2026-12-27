"use client";

import type { KeyboardEvent, PointerEvent } from "react";
import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import {
  Badge,
  CadBackdrop,
  q,
  TecDefs,
  ToggleChip,
  TPAL,
  useLiveClock,
  useTecId,
} from "./dibujo-tec";

/** Tecnología 1.º ESO · 02 Expresión y comunicación gráfica · 1. Instrumentos de dibujo y trazados básicos. */

/** Reto: el segmento AB está inclinado 30°. Girar la recta que pasa por su punto medio hasta que sea su mediatriz (120°). */
export const AB_DEG = 30;
export const TARGET = 120;

type State = { deg: number; checked: boolean };
const INITIAL: State = { deg: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.deg === "number" && Number.isInteger(s.deg) && s.deg % 15 === 0 && s.deg >= 0 && s.deg <= 165;
  return { deg: ok ? (s.deg as number) : 0, checked: s.checked === true };
};

/** Ángulo agudo (o recto) entre la recta y AB. */
export const angleWithAB = (deg: number) => {
  const d = Math.abs(deg - AB_DEG) % 180;
  return Math.min(d, 180 - d);
};

export function checkBisector(deg: number) {
  const a = angleWithAB(deg);
  if (a === 90) return { ok: true, message: "Conseguido: la recta forma 90° con AB y pasa por su punto medio. Es la mediatriz: cada punto suyo está a la misma distancia de A que de B." };
  if (a === 0) return { ok: false, message: "La recta coincide con AB. La mediatriz tiene que cortarlo en ángulo recto." };
  return { ok: false, message: `La recta forma ${a}° con AB. La mediatriz es perpendicular: tiene que formar 90°.` };
}

const A = { x: 140, y: 204 };
const L = 196;
const B = {
  x: q(A.x + L * Math.cos((AB_DEG * Math.PI) / 180)),
  y: q(A.y - L * Math.sin((AB_DEG * Math.PI) / 180)),
};
const M = { x: q((A.x + B.x) / 2), y: q((A.y + B.y) / 2) };

/** Marcas de compás (radio 118) desde A y B que se cortan sobre la mediatriz. */
const R_ARC = 118;
const H = Math.sqrt(R_ARC * R_ARC - (L / 2) * (L / 2));
const U = {
  x: Math.cos(((AB_DEG + 90) * Math.PI) / 180),
  y: -Math.sin(((AB_DEG + 90) * Math.PI) / 180),
};
const TICKS = [A, B].flatMap((c) =>
  [1, -1].map((sgn) => {
    const p = { x: M.x + sgn * H * U.x, y: M.y + sgn * H * U.y };
    const f = Math.atan2(p.y - c.y, p.x - c.x);
    const at = (g: number) => `${q(c.x + R_ARC * Math.cos(g))},${q(c.y + R_ARC * Math.sin(g))}`;
    return `M${at(f - 0.22)} A${R_ARC},${R_ARC} 0 0 1 ${at(f + 0.22)}`;
  }),
);

const TOOLS = [
  { id: "regla", name: "Regla graduada", info: "Mide longitudes en mm y sirve de apoyo recto para trazar líneas finas." },
  { id: "escuadra", name: "Escuadra (90°·45°·45°)", info: "Triángulo rectángulo isósceles: traza 45°, 90° y desliza sobre el cartabón." },
  { id: "cartabon", name: "Cartabón (90°·60°·30°)", info: "Triángulo escaleno: junto con la escuadra da ángulos de 15° en 15°." },
  { id: "compas", name: "Compás de precisión", info: "Traza arcos y circunferencias y traslada medidas iguales sin leer números." },
] as const;

export default function L08Trazados() {
  const svgId = useTecId();
  const [state, setState] = useNotebookState("tec1-08", INITIAL, validate);
  const [toolIdx, setToolIdx] = useState(0);
  const [checkEquidist, setCheckEquidist] = useState(false);

  const result = state.checked ? checkBisector(state.deg) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Los instrumentos",
      beats: 3,
      tutor: {
        say: ["El dibujo técnico es un lenguaje con normas: un plano hecho en Madrid se puede fabricar en Tokio sin hablar el mismo idioma."],
        doubts: [{ id: "angulos", label: "¿Qué ángulos tienen la escuadra y el cartabón?", message: "La escuadra tiene 90°, 45° y 45°. El cartabón, 90°, 60° y 30°. Combinándolos salen también 15°, 75°, 105°…" }],
      },
    },
    {
      title: "Paralelas, perpendiculares y mediatriz",
      beats: 3,
      tutor: {
        say: ["Con escuadra y cartabón se trazan paralelas y perpendiculares; con el compás, la mediatriz."],
        doubts: [{ id: "mediatriz", label: "¿Qué tiene de especial la mediatriz?", message: "Cada uno de sus puntos está a la misma distancia de los dos extremos del segmento." }],
      },
    },
    {
      title: "Traza la mediatriz",
      done: solved,
      tutor: {
        say: ["Gira el tirador morado de la recta que pasa por el punto medio de AB hasta que sea su mediatriz."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "AB está inclinado 30°. Una perpendicular forma 90° con él." }],
      },
    },
  ];

  const resetAll = () => {
    setToolIdx(0);
    setCheckEquidist(false);
    setState(INITIAL);
  };

  return (
    <Notebook lessonId="tec1-08" title="Instrumentos de dibujo y trazados básicos" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L08Body
          svgId={svgId}
          page={page}
          beat={beat}
          state={state}
          setState={setState}
          result={result}
          solved={solved}
          toolIdx={toolIdx}
          setToolIdx={setToolIdx}
          checkEquidist={checkEquidist}
          setCheckEquidist={setCheckEquidist}
        />
      )}
    </Notebook>
  );
}

function L08Body({
  svgId,
  page,
  beat,
  state,
  setState,
  result,
  solved,
  toolIdx,
  setToolIdx,
  checkEquidist,
  setCheckEquidist,
}: {
  svgId: string;
  page: number;
  beat: number;
  state: State;
  setState: (updater: State | ((prev: State) => State)) => void;
  result: { ok: boolean; message: string } | null;
  solved: boolean;
  toolIdx: number;
  setToolIdx: (v: number) => void;
  checkEquidist: boolean;
  setCheckEquidist: (v: boolean | ((p: boolean) => boolean)) => void;
}) {
  const clock = useLiveClock(page <= 1, 1);

  if (page === 0) {
    const activeTool = TOOLS[toolIdx]!;
    const compAngle = (clock * 1.3) % (Math.PI * 2);
    const penX = q(372 + 34 * Math.cos(compAngle));
    const penY = q(152 + 34 * Math.sin(compAngle));

    return (
      <>
        <PageHeading eyebrow="Explicar; cada instrumento, su trabajo">Los instrumentos</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>La regla mide y traza rectas. El trazo debe ser fino y constante: una punta gastada cambia la medida.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>La escuadra (90°, 45°, 45°) y el cartabón (90°, 60°, 30°) trazan paralelas, perpendiculares y ángulos exactos.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>El compás traza arcos y circunferencias; el transportador mide ángulos.</p>
              <Note tone="blue">Un lápiz afilado y una lámina limpia son parte de la precisión del dibujo.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Mesa de dibujo técnico con regla, escuadra, cartabón y compás">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Mesa de dibujo técnico · pulsa un instrumento" />

              {/* Regla graduada de aluminio */}
              <g
                role="button"
                tabIndex={0}
                aria-label="Regla graduada"
                data-notebook-interactive="true"
                style={{ cursor: "pointer" }}
                onClick={(e) => {
                  e.stopPropagation();
                  setToolIdx(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    e.stopPropagation();
                    setToolIdx(0);
                  }
                }}
              >
                <rect x={34} y={40} width={412} height={32} rx={3} fill={`url(#${svgId}-steel)`} stroke={toolIdx === 0 ? TPAL.blueprint : TPAL.steelStroke} strokeWidth={toolIdx === 0 ? 2 : 1.2} />
                {Array.from({ length: 41 }, (_, i) => (
                  <line key={i} x1={44 + i * 9.8} x2={44 + i * 9.8} y1={40} y2={i % 5 === 0 ? 55 : 48} stroke={TPAL.ink} strokeWidth={i % 5 === 0 ? 1.1 : 0.7} />
                ))}
                <text x={440} y={66} textAnchor="end" fontSize={9.5} fontWeight={700} fill={TPAL.steelStroke}>
                  mm
                </text>
              </g>

              {/* Escuadra con hueco interior */}
              {beat >= 1 && (
                <g
                  role="button"
                  tabIndex={0}
                  aria-label="Escuadra 45°"
                  data-notebook-interactive="true"
                  style={{ cursor: "pointer" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setToolIdx(1);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      setToolIdx(1);
                    }
                  }}
                >
                  <polygon points="44,238 168,238 44,114" fill={TPAL.blueprintSoft} fillOpacity={0.78} stroke={toolIdx === 1 ? TPAL.blueprint : TPAL.blueprintDark} strokeWidth={toolIdx === 1 ? 2.2 : 1.4} strokeLinejoin="round" />
                  <polygon points="62,220 124,220 62,158" fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1} strokeLinejoin="round" />
                  <text x={52} y={252} fontSize={10.5} fontWeight={700} fill={TPAL.blueprint}>
                    Escuadra · 45°
                  </text>
                </g>
              )}

              {/* Cartabón 30/60 */}
              {beat >= 1 && (
                <g
                  role="button"
                  tabIndex={0}
                  aria-label="Cartabón 30° y 60°"
                  data-notebook-interactive="true"
                  style={{ cursor: "pointer" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setToolIdx(2);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      setToolIdx(2);
                    }
                  }}
                >
                  <polygon points="196,238 334,238 196,158" fill={TPAL.warnSoft} fillOpacity={0.8} stroke={toolIdx === 2 ? TPAL.warn : "#9a3412"} strokeWidth={toolIdx === 2 ? 2.2 : 1.4} strokeLinejoin="round" />
                  <polygon points="212,224 282,224 212,184" fill="#ffffff" stroke={TPAL.warn} strokeWidth={1} strokeLinejoin="round" />
                  <text x={200} y={252} fontSize={10.5} fontWeight={700} fill={TPAL.warn}>
                    Cartabón · 30°/60°
                  </text>
                </g>
              )}

              {/* Compás metálico animado */}
              {beat >= 2 && (
                <g
                  role="button"
                  tabIndex={0}
                  aria-label="Compás de precisión"
                  data-notebook-interactive="true"
                  style={{ cursor: "pointer" }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setToolIdx(3);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      e.stopPropagation();
                      setToolIdx(3);
                    }
                  }}
                >
                  <circle cx={372} cy={152} r={34} fill="none" stroke={TPAL.ok} strokeWidth={1.8} strokeDasharray="4 2" />
                  <circle cx={372} cy={152} r={2.5} fill={TPAL.ink} />
                  <line x1={372} x2={384} y1={152} y2={92} stroke={TPAL.steelStroke} strokeWidth={2.6} strokeLinecap="round" />
                  <line x1={penX} x2={384} y1={penY} y2={92} stroke={TPAL.steelStroke} strokeWidth={2.6} strokeLinecap="round" />
                  <circle cx={384} cy={92} r={4} fill={`url(#${svgId}-copper)`} stroke={TPAL.ink} strokeWidth={1} />
                  <circle cx={penX} cy={penY} r={3} fill={TPAL.ok} />
                  <text x={372} y={206} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ok}>
                    Compás
                  </text>
                </g>
              )}

              {/* Ficha técnica inferior */}
              <rect x={24} y={262} width={432} height={40} rx={7} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.2} />
              <text x={36} y={279} fontSize={10.5} fontWeight={700} fill={TPAL.blueprintDark}>
                {activeTool.name}
              </text>
              <text x={36} y={295} fontSize={10} fill={TPAL.ink}>
                {activeTool.info}
              </text>
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const slide = q((Math.sin(clock * 1.4) * 0.5 + 0.5) * 86);
    return (
      <>
        <PageHeading eyebrow="Explicar; trazados básicos">Paralelas, perpendiculares y mediatriz</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Paralelas: no se cortan. Se apoya un cateto de la escuadra sobre el cartabón fijo y se desliza sin girarla.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Perpendiculares: se cortan a 90°. Al girar la escuadra 90° sobre el apoyo salen rectas perpendiculares.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Mediatriz de AB: dos arcos del mismo radio desde A y desde B se cortan arriba y abajo; la recta que los une es perpendicular en el punto medio.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Animación de paralelas, perpendicular y mediatriz con escuadra y compás">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Trazados fundamentales" />

              {beat === 0 && (
                <g pointerEvents="none">
                  {/* Cartabón fijo de guía */}
                  <polygon points="62,258 62,74 166,258" fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.5} />
                  {/* Escuadra deslizante */}
                  <polygon
                    points={`${110 + slide},${180 - slide * 0.4} ${290 + slide},${180 - slide * 0.4} ${110 + slide},${74 - slide * 0.4}`}
                    fill={TPAL.blueprintSoft}
                    fillOpacity={0.78}
                    stroke={TPAL.blueprint}
                    strokeWidth={1.6}
                  />
                  {[0, 1, 2].map((k) => (
                    <line key={k} x1={120} x2={420} y1={108 + k * 42} y2={108 + k * 42} stroke={k === 0 ? TPAL.ink : TPAL.blueprint} strokeWidth={2} />
                  ))}
                  <Badge x={360} y={276} text="La escuadra desliza sin girar" tone="blue" />
                </g>
              )}

              {beat === 1 && (
                <g pointerEvents="none">
                  <line x1={68} x2={412} y1={210} y2={210} stroke={TPAL.ink} strokeWidth={2.4} />
                  <line x1={240} x2={240} y1={58} y2={264} stroke={TPAL.warn} strokeWidth={2.4} />
                  <polyline points="240,192 258,192 258,210" fill="none" stroke={TPAL.warn} strokeWidth={1.8} />
                  <circle cx={246} cy={204} r={2} fill={TPAL.warn} />
                  <Badge x={338} y={102} text="Ángulo recto = 90°" tone="warn" />
                </g>
              )}

              {beat === 2 && (
                <g>
                  <line x1={128} x2={352} y1={164} y2={164} stroke={TPAL.ink} strokeWidth={2.6} />
                  <circle cx={128} cy={164} r={4.5} fill={TPAL.ink} />
                  <circle cx={352} cy={164} r={4.5} fill={TPAL.ink} />
                  <text x={116} y={182} textAnchor="end" fontSize={13} fontWeight={700} fill={TPAL.ink}>
                    A
                  </text>
                  <text x={364} y={182} fontSize={13} fontWeight={700} fill={TPAL.ink}>
                    B
                  </text>
                  <path d="M 240,48 A 160,160 0 0 1 240,280" fill="none" stroke={TPAL.muted} strokeWidth={1.4} strokeDasharray="4 3" />
                  <path d="M 240,48 A 160,160 0 0 0 240,280" fill="none" stroke={TPAL.muted} strokeWidth={1.4} strokeDasharray="4 3" />
                  <line x1={240} x2={240} y1={42} y2={278} stroke={TPAL.ok} strokeWidth={2.4} />
                  <polyline points="240,150 254,150 254,164" fill="none" stroke={TPAL.ok} strokeWidth={1.6} />
                  {checkEquidist && (
                    <g pointerEvents="none">
                      <line x1={128} y1={164} x2={240} y2={92} stroke={TPAL.blueprint} strokeWidth={1.6} strokeDasharray="4 3" />
                      <line x1={352} y1={164} x2={240} y2={92} stroke={TPAL.blueprint} strokeWidth={1.6} strokeDasharray="4 3" />
                      <circle cx={240} cy={92} r={4.5} fill={TPAL.blueprint} />
                      <Badge x={364} y={84} text="PA = PB = 13,3 cm" tone="blue" />
                    </g>
                  )}
                  <ToggleChip
                    x={24}
                    y={276}
                    w={190}
                    label={checkEquidist ? "Ocultar distancias PA = PB" : "Comprobar punto P (PA = PB)"}
                    active={checkEquidist}
                    color={TPAL.blueprint}
                    ariaLabel="Comprobar equidistancia de un punto de la mediatriz"
                    onClick={() => setCheckEquidist((v) => !v)}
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
  const dx = q(118 * Math.cos(rad));
  const dy = q(-118 * Math.sin(rad));
  const hx = q(M.x + dx);
  const hy = q(M.y + dy);
  const ang = angleWithAB(state.deg);

  const setDeg = (next: number) => {
    const snapped = ((Math.round(next / 15) * 15) % 180 + 180) % 180;
    const clamped = Math.min(165, Math.max(0, snapped));
    setState((s) => (s.deg === clamped ? s : { deg: clamped, checked: false }));
  };

  const dragRotate = (e: PointerEvent<SVGGElement>) => {
    const svg = e.currentTarget.ownerSVGElement;
    const matrix = svg?.getScreenCTM?.();
    if (!svg || !matrix) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const local = pt.matrixTransform(matrix.inverse());
    let deg = (Math.atan2(M.y - local.y, local.x - M.x) * 180) / Math.PI;
    if (deg < 0) deg += 180;
    setDeg(deg);
  };

  const onKeyRotate = (e: KeyboardEvent<SVGGElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    e.stopPropagation();
    const next = Math.max(0, Math.min(165, state.deg + (e.key === "ArrowRight" ? 15 : -15)));
    setState((s) => (s.deg === next ? s : { deg: next, checked: false }));
  };

  // Punto de muestra sobre la recta para comparar distancias a A y B
  const sx = q(M.x + 68 * Math.cos(rad));
  const sy = q(M.y - 68 * Math.sin(rad));
  const dA = Math.hypot(sx - A.x, sy - A.y) / 20;
  const dB = Math.hypot(sx - B.x, sy - B.y) / 20;

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Traza la mediatriz</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">El segmento AB está inclinado 30° sobre la horizontal. Gira la recta que pasa por su punto medio hasta que sea su mediatriz.</p>
          <p className="nb-caption">Arrastra el tirador morado alrededor del punto medio M o usa las flechas ← / →.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Goniómetro interactivo para girar la recta hasta la mediatriz de AB">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Goniómetro · arrastra el tirador de la recta" />

            {/* Aro del goniómetro centrado en M */}
            <circle cx={M.x} cy={M.y} r={118} fill="none" stroke={TPAL.panelBorder} strokeWidth={1.2} strokeDasharray="4 4" />
            <line x1={M.x - 128} x2={M.x + 128} y1={M.y} y2={M.y} stroke={TPAL.panelBorder} strokeWidth={0.9} strokeDasharray="3 3" />

            {/* Segmento AB */}
            <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={TPAL.ink} strokeWidth={3} strokeLinecap="round" />
            <circle cx={A.x} cy={A.y} r={4.5} fill={TPAL.ink} />
            <circle cx={B.x} cy={B.y} r={4.5} fill={TPAL.ink} />
            <text x={A.x - 10} y={A.y + 14} textAnchor="end" fontSize={12.5} fontWeight={700} fill={TPAL.ink}>
              A
            </text>
            <text x={B.x + 10} y={B.y - 4} fontSize={12.5} fontWeight={700} fill={TPAL.ink}>
              B
            </text>

            {/* Distancias comparativas desde P sobre la recta */}
            <line x1={A.x} y1={A.y} x2={sx} y2={sy} stroke={TPAL.blueprint} strokeWidth={1.1} strokeDasharray="3 3" strokeOpacity={0.55} />
            <line x1={B.x} y1={B.y} x2={sx} y2={sy} stroke={TPAL.blueprint} strokeWidth={1.1} strokeDasharray="3 3" strokeOpacity={0.55} />

            {/* Arcos de compás cuando está resuelto */}
            {solved && TICKS.map((d, k) => <path key={k} d={d} fill="none" stroke={TPAL.ok} strokeWidth={1.6} />)}

            {/* Recta manipulable */}
            <line x1={q(M.x - dx)} y1={q(M.y - dy)} x2={hx} y2={hy} stroke={solved ? TPAL.ok : TPAL.accent} strokeWidth={2.6} />
            <circle cx={M.x} cy={M.y} r={4.5} fill={solved ? TPAL.ok : TPAL.accent} stroke="#ffffff" strokeWidth={1.3} />

            {/* Tirador giratorio directo */}
            <g
              role="button"
              tabIndex={0}
              aria-label={`giro: ${state.deg}°`}
              data-notebook-interactive="true"
              style={{ cursor: "grab" }}
              onPointerDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                e.currentTarget.focus();
                e.currentTarget.setPointerCapture?.(e.pointerId);
                dragRotate(e);
              }}
              onPointerMove={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                  e.preventDefault();
                  dragRotate(e);
                }
              }}
              onPointerUp={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                  e.currentTarget.releasePointerCapture?.(e.pointerId);
                }
              }}
              onKeyDown={onKeyRotate}
            >
              <circle cx={hx} cy={hy} r={18} fill="transparent" />
              <circle cx={hx} cy={hy} r={9.5} fill={solved ? TPAL.ok : TPAL.accent} fillOpacity={0.22} />
              <circle cx={hx} cy={hy} r={6} fill={solved ? TPAL.ok : TPAL.accent} stroke="#ffffff" strokeWidth={1.8} />
            </g>

            {/* Telemetría en vivo */}
            <Badge x={456} y={48} text={`Ángulo con AB: ${ang}°`} tone={ang === 90 ? "ok" : "accent"} anchor="end" />
            <Badge x={456} y={76} text={`Giro horizontal: ${state.deg}°`} tone="blue" anchor="end" />
            <Badge
              x={240}
              y={290}
              text={`Punto prueba → d(A) = ${num(dA, 1)} cm · d(B) = ${num(dB, 1)} cm`}
              tone={ang === 90 ? "ok" : "neutral"}
            />
          </svg>
        </div>
      </div>
    </>
  );
}
