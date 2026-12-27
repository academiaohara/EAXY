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
  ForceArrow,
  IsoBlock,
  q,
  TecDefs,
  ToggleChip,
  TPAL,
  useTecId,
} from "./dibujo-tec";

/** Tecnología 1.º ESO · 03 Materiales de uso técnico · 2. Propiedades de los materiales. */

/** Reto: una tira de goma de 40 mm. Hasta 6 N se comporta como elástica (4 mm por newton) y al soltarla vuelve a 40 mm.
 *  Por encima de 6 N queda deformada 3 mm por cada newton de más. Hay que encontrar la mayor carga sin deformación. */
export const L0 = 40;
export const LIMIT = 6;
const ELASTIC = 4;
const PLASTIC = 3;

type State = { f: number; checked: boolean };
const INITIAL: State = { f: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { f: typeof s.f === "number" && Number.isInteger(s.f) && s.f >= 0 && s.f <= 10 ? s.f : 0, checked: s.checked === true };
};

/** Deformación que queda al soltar la goma, en mm. */
export const residual = (f: number) => Math.max(0, f - LIMIT) * PLASTIC;
/** Longitud de la goma con la carga colgada, en mm. */
export const loaded = (f: number) => L0 + ELASTIC * f + residual(f);

export function checkLimit(f: number) {
  if (f === LIMIT) return { ok: true, message: "Conseguido: con 6 N la goma se estira 24 mm y vuelve a 40 mm. Es su límite elástico: con un newton más ya queda deformada." };
  if (f === 0) return { ok: false, message: "Sin carga no hay nada que comprobar: cuelga algo de la goma." };
  if (f < LIMIT) return { ok: false, message: `Con ${f} N la goma vuelve a su longitud, pero todavía aguanta más carga sin deformarse.` };
  return { ok: false, message: `Con ${f} N la goma queda ${residual(f)} mm más larga al soltarla: ha pasado de elástica a plástica.` };
}

/** Dibujo del reto: 1,7 px por mm, colgada de y = 58. */
const K = 1.7;
const TOP = 58;

const PROP_GROUPS = [
  { id: "fis", title: "Físicas", sub: "densidad, conductividad, magnetismo", detail: "Describen cómo responde el material a la electricidad, el calor, la luz o la gravedad.", c: TPAL.blueprint, x: 24, y: 50 },
  { id: "mec", title: "Mecánicas", sub: "dureza, elasticidad, tenacidad", detail: "Miden cómo aguanta fuerzas, rayado, estiramiento o golpes sin romperse.", c: TPAL.warn, x: 248, y: 50 },
  { id: "tec", title: "Tecnológicas", sub: "cortar, soldar, moldear", detail: "Indican lo fácil que resulta darle forma y unirlo en el taller o la industria.", c: TPAL.accent, x: 24, y: 152 },
  { id: "eco", title: "Ecológicas", sub: "reciclable, renovable, toxicidad", detail: "Evalúan su huella ambiental al fabricarse, usarse y desecharse.", c: TPAL.ok, x: 248, y: 152 },
] as const;

export default function L16Propiedades() {
  const svgId = useTecId();
  const [state, setState] = useNotebookState("tec1-16", INITIAL, validate);
  const [propIdx, setPropIdx] = useState(0);
  const [forceApplied, setForceApplied] = useState(true);

  const result = state.checked ? checkLimit(state.f) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Cómo se comporta un material",
      beats: 2,
      tutor: {
        say: ["Las propiedades dicen cómo responde un material a la electricidad, al calor, a los golpes o a las herramientas."],
        doubts: [{ id: "para", label: "¿Para qué sirve conocerlas?", message: "Para elegir el material de cada pieza: un cable necesita conducir, su funda necesita aislar." }],
      },
    },
    {
      title: "Elástico, plástico y frágil",
      beats: 3,
      tutor: {
        say: ["Ante una fuerza, un material puede recuperar su forma, quedarse deformado o romperse."],
        doubts: [{ id: "tenaz", label: "¿Qué es tenaz?", message: "Lo contrario de frágil: absorbe un golpe deformándose antes de romperse, como el acero." }],
      },
    },
    {
      title: "Encuentra el límite elástico",
      done: solved,
      tutor: {
        say: ["Cuelga pesos de la goma arrastrando la pesa o el riel y mira cuándo deja de volver a 40 mm."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Sube la carga de una en una. En cuanto la línea discontinua baja de la marca de 40 mm, te has pasado." }],
      },
    },
  ];

  const resetAll = () => {
    setPropIdx(0);
    setForceApplied(true);
    setState(INITIAL);
  };

  return (
    <Notebook lessonId="tec1-16" title="Propiedades de los materiales" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L16Body
          svgId={svgId}
          page={page}
          beat={beat}
          state={state}
          setState={setState}
          result={result}
          solved={solved}
          propIdx={propIdx}
          setPropIdx={setPropIdx}
          forceApplied={forceApplied}
          setForceApplied={setForceApplied}
        />
      )}
    </Notebook>
  );
}

function L16Body({
  svgId,
  page,
  beat,
  state,
  setState,
  result,
  solved,
  propIdx,
  setPropIdx,
  forceApplied,
  setForceApplied,
}: {
  svgId: string;
  page: number;
  beat: number;
  state: State;
  setState: (updater: State | ((prev: State) => State)) => void;
  result: { ok: boolean; message: string } | null;
  solved: boolean;
  propIdx: number;
  setPropIdx: (v: number) => void;
  forceApplied: boolean;
  setForceApplied: (v: boolean | ((p: boolean) => boolean)) => void;
}) {
  const loadAnim = useTween(forceApplied ? 1 : 0, `${page}-${beat}-${forceApplied}`);

  if (page === 0) {
    const activeProp = PROP_GROUPS[propIdx]!;
    return (
      <>
        <PageHeading eyebrow="Explicar; cuatro grupos de propiedades">Cómo se comporta un material</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Físicas: densidad, conductividad eléctrica o térmica, magnetismo. Mecánicas: dureza, elasticidad, resistencia.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Tecnológicas: facilidad para cortar, soldar o moldear. Ecológicas: si es renovable, reciclable o biodegradable.</p>
              <Note tone="blue">Ningún material es el mejor en todas las propiedades a la vez.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro familias de propiedades de los materiales">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Propiedades técnicas · pulsa una categoría" />

              {PROP_GROUPS.map((g, i) => {
                const enabled = i < 2 || beat >= 1;
                const isSel = propIdx === i;
                return (
                  <g
                    key={g.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${g.title}: ${g.sub}`}
                    data-notebook-interactive="true"
                    style={{ cursor: "pointer" }}
                    opacity={enabled ? 1 : 0.35}
                    onClick={(e) => {
                      e.stopPropagation();
                      setPropIdx(i);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        e.stopPropagation();
                        setPropIdx(i);
                      }
                    }}
                  >
                    <rect x={g.x} y={g.y} width={208} height={82} rx={9} fill="#ffffff" stroke={isSel ? g.c : TPAL.panelBorder} strokeWidth={isSel ? 2 : 1.1} />
                    <rect x={g.x + 12} y={g.y + 12} width={8} height={58} rx={3} fill={g.c} />
                    <text x={g.x + 30} y={g.y + 32} fontSize={13} fontWeight={700} fill={g.c}>
                      {g.title}
                    </text>
                    <text x={g.x + 30} y={oY(g.y)} fontSize={10} fill={TPAL.ink}>
                      {g.sub}
                    </text>
                  </g>
                );
              })}

              <rect x={24} y={258} width={432} height={40} rx={7} fill="#ffffff" stroke={activeProp.c} strokeWidth={1.2} />
              <text x={36} y={275} fontSize={10.5} fontWeight={700} fill={activeProp.c}>
                {activeProp.title}
              </text>
              <text x={36} y={290} fontSize={10} fill={TPAL.ink}>
                {activeProp.detail}
              </text>
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const springH = q(58 + loadAnim * 52);
    const clayH = forceApplied ? q(54 - loadAnim * 22) : 32;
    const clayW = forceApplied ? q(54 + loadAnim * 24) : 78;
    const glassBroken = forceApplied && beat >= 2;

    return (
      <>
        <PageHeading eyebrow="Explicar; frente a una fuerza">Elástico, plástico y frágil</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Elástico: se estira o deforma bajo carga, pero recupera su forma exacta al soltarla (muelle, goma).</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Plástico: conserva la nueva forma cuando cesa la fuerza (plastilina, arcilla húmeda).</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Frágil: se rompe de golpe sin apenas deformarse antes (vidrio, cerámica).</p>
              <Note tone="blue">Muchos materiales son elásticos con poca carga y plásticos si se supera su límite.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ensayo interactivo de comportamiento elástico, plástico y frágil">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Banco comparativo · aplica y suelta la fuerza" />

              {/* 1. Muelle elástico */}
              <rect x={28} y={50} width={132} height={206} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
              <text x={94} y={70} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.blueprint}>
                Elástico
              </text>
              <line x1={64} x2={124} y1={84} y2={84} stroke={TPAL.steelStroke} strokeWidth={3} />
              <path
                d={`M94,84 ${Array.from({ length: 7 }, (_, k) => `L${k % 2 === 0 ? 106 : 82},${q(84 + ((k + 1) * springH) / 7)}`).join(" ")} L94,${q(84 + springH)}`}
                fill="none"
                stroke={TPAL.blueprint}
                strokeWidth={2.4}
                strokeLinejoin="round"
              />
              {forceApplied && <ForceArrow x1={94} y1={q(90 + springH)} x2={94} y2={q(118 + springH)} color={TPAL.warn} width={2} />}
              <Badge x={94} y={240} text={forceApplied ? "Se estira" : "Vuelve a 100 %"} tone="blue" w={112} />

              {/* 2. Plastilina plástica */}
              {beat >= 1 && (
                <g pointerEvents="none">
                  <rect x={174} y={50} width={132} height={206} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.3} />
                  <text x={240} y={70} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.warn}>
                    Plástico
                  </text>
                  <rect x={q(240 - clayW / 2)} y={q(194 - clayH)} width={clayW} height={clayH} rx={8} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.8} />
                  {forceApplied && <ForceArrow x1={240} y1={110} x2={240} y2={q(190 - clayH)} color={TPAL.warn} width={2} />}
                  <Badge x={240} y={240} text="Queda deformado" tone="warn" w={112} />
                </g>
              )}

              {/* 3. Vidrio frágil */}
              {beat >= 2 && (
                <g pointerEvents="none">
                  <rect x={320} y={50} width={132} height={206} rx={8} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={1.3} />
                  <text x={386} y={70} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
                    Frágil
                  </text>
                  {!glassBroken ? (
                    <rect x={346} y={136} width={80} height={46} rx={2} fill={TPAL.waterSoft} stroke={TPAL.steelStroke} strokeWidth={1.6} />
                  ) : (
                    <g>
                      <polygon points="346,136 382,136 376,162 346,182" fill={TPAL.waterSoft} stroke={TPAL.ink} strokeWidth={1.3} />
                      <polygon points="390,136 426,136 426,182 384,160" fill={TPAL.waterSoft} stroke={TPAL.ink} strokeWidth={1.3} />
                      <polygon points="354,186 380,168 416,186" fill={TPAL.waterSoft} stroke={TPAL.ink} strokeWidth={1.3} />
                    </g>
                  )}
                  <Badge x={386} y={240} text={glassBroken ? "Se fractura" : "Sin deformar"} tone={glassBroken ? "warn" : "neutral"} w={112} />
                </g>
              )}

              <ToggleChip
                x={24}
                y={274}
                w={196}
                label={forceApplied ? "Soltar carga de ensayo" : "Aplicar carga de ensayo"}
                active={forceApplied}
                color={TPAL.blueprint}
                ariaLabel="Aplicar o soltar la fuerza de ensayo en los tres materiales"
                onClick={() => setForceApplied((v) => !v)}
              />
            </svg>
          </div>
        </div>
      </>
    );
  }

  const len = q(loaded(state.f) * K);
  const back = q((L0 + residual(state.f)) * K);
  const deformed = residual(state.f) > 0;

  // Gráfica Fuerza–Alargamiento (x: F 0..10, y: ΔL 0..42 mm)
  const gx = 324;
  const gy = 212;
  const gw = 122;
  const gh = 112;
  const pxF = (f: number) => q(gx + (f / 10) * gw);
  const pyL = (dl: number) => q(gy - (dl / 42) * gh);
  const curvePts = Array.from({ length: 11 }, (_, f) => `${pxF(f)},${pyL(loaded(f) - L0)}`).join(" ");

  const dragWeight = (e: PointerEvent<SVGGElement>) => {
    const svg = e.currentTarget.ownerSVGElement;
    const matrix = svg?.getScreenCTM?.();
    if (!svg || !matrix) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const local = pt.matrixTransform(matrix.inverse());
    // Buscar la fuerza f ∈ [0..10] cuyo extremo inferior está más cerca de local.y
    let bestF = 0;
    let bestDist = Infinity;
    for (let f = 0; f <= 10; f += 1) {
      const yEnd = TOP + loaded(f) * K + 12;
      const dist = Math.abs(local.y - yEnd);
      if (dist < bestDist) {
        bestDist = dist;
        bestF = f;
      }
    }
    setState((s) => (s.f === bestF ? s : { f: bestF, checked: false }));
  };

  const changeF = (next: number) => {
    const clamped = Math.max(0, Math.min(10, Math.round(next)));
    setState((s) => (s.f === clamped ? s : { f: clamped, checked: false }));
  };

  const onWeightKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : -1;
    changeF(state.f + dir);
  };

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Encuentra el límite elástico</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">Una tira de goma mide 40 mm. Cuelga de ella la mayor carga con la que, al soltarla, vuelve a medir 40 mm.</p>
          <p className="nb-caption">Arrastra la pesa hacia abajo o usa − / +. Mira la longitud «al soltar» y el codo de la curva.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Máquina de ensayo de tracción con goma, pesa arrastrable y curva fuerza-alargamiento">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Máquina de tracción · arrastra la pesa" />

            {/* Soporte superior de acero */}
            <IsoBlock
              x={84}
              y={42}
              w={188}
              h={16}
              dx={5}
              dy={-4}
              frontFill={`url(#${svgId}-steel)`}
              topFill={TPAL.steelLight}
              sideFill={TPAL.steelDark}
              stroke={TPAL.steelStroke}
            />

            {/* Regla vertical de referencia 40 mm */}
            <line x1={64} x2={212} y1={q(TOP + L0 * K)} y2={q(TOP + L0 * K)} stroke={TPAL.muted} strokeDasharray="3 3" />
            <text x={24} y={q(TOP + L0 * K + 3.5)} textAnchor="start" fontSize={9.5} fontWeight={600} fill={TPAL.muted}>
              40 mm
            </text>

            {/* Tira de goma estirada bajo carga */}
            <rect
              x={136}
              y={TOP}
              width={16}
              height={len}
              rx={3}
              fill={solved ? TPAL.okSoft : deformed ? TPAL.warnSoft : TPAL.blueprintSoft}
              stroke={solved ? TPAL.ok : deformed ? TPAL.warn : TPAL.ink}
              strokeWidth={1.6}
            />
            <DimLine x1={128} y1={TOP} x2={128} y2={q(TOP + len)} label={`${loaded(state.f)} mm`} offset={28} color={TPAL.blueprintDark} />

            {/* Testigo lateral "al soltar" */}
            <rect
              x={196}
              y={TOP}
              width={14}
              height={back}
              rx={2}
              fill={deformed ? TPAL.warnSoft : "none"}
              stroke={deformed ? TPAL.warn : TPAL.ok}
              strokeDasharray="4 3"
              strokeWidth={1.6}
            />
            <g pointerEvents="none">
              <text x={218} y={q(TOP + back - 3)} fontSize={9.5} fontWeight={600} fill={deformed ? TPAL.warn : TPAL.ok}>
                al soltar:
              </text>
              <text x={218} y={q(TOP + back + 9)} fontSize={10} fontWeight={700} fill={deformed ? TPAL.warn : TPAL.ok}>
                {`${L0 + residual(state.f)} mm`}
              </text>
            </g>

            {/* Pesa arrastrable directamente */}
            <g
              role="button"
              tabIndex={0}
              aria-label={`carga: ${state.f} N`}
              data-notebook-interactive="true"
              style={{ cursor: "ns-resize" }}
              onPointerDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                e.currentTarget.focus();
                e.currentTarget.setPointerCapture?.(e.pointerId);
                dragWeight(e);
              }}
              onPointerMove={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                  e.preventDefault();
                  dragWeight(e);
                }
              }}
              onPointerUp={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) e.currentTarget.releasePointerCapture?.(e.pointerId);
              }}
              onKeyDown={onWeightKey}
            >
              <rect x={118} y={q(TOP + len - 4)} width={52} height={42} fill="transparent" />
              <IsoBlock
                x={126}
                y={q(TOP + len)}
                w={36}
                h={q(16 + state.f * 1.1)}
                dx={5}
                dy={-3}
                frontFill={state.f === 0 ? "#ffffff" : `url(#${svgId}-steel-dark)`}
                topFill={TPAL.steelLight}
                sideFill={TPAL.steelDark}
                stroke={TPAL.ink}
              />
              <text x={144} y={q(TOP + len + 12 + state.f * 0.5)} textAnchor="middle" fontSize={10} fontWeight={700} fill={state.f === 0 ? TPAL.muted : "#ffffff"} pointerEvents="none">
                {`${state.f} N`}
              </text>
            </g>

            {/* Gráfica en vivo Fuerza vs Alargamiento */}
            <rect x={300} y={50} width={158} height={186} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
            <text x={312} y={68} fontSize={9} fontWeight={700} fill={TPAL.muted}>
              CURVA FUERZA – ΔL
            </text>
            <line x1={gx} x2={gx + gw} y1={gy} y2={gy} stroke={TPAL.steelStroke} strokeWidth={1.1} />
            <line x1={gx} x2={gx} y1={gy} y2={gy - gh} stroke={TPAL.steelStroke} strokeWidth={1.1} />
            <polyline points={curvePts} fill="none" stroke={TPAL.panelBorder} strokeWidth={1.4} />
            <polyline
              points={Array.from({ length: state.f + 1 }, (_, f) => `${pxF(f)},${pyL(loaded(f) - L0)}`).join(" ")}
              fill="none"
              stroke={deformed ? TPAL.warn : TPAL.ok}
              strokeWidth={2.4}
            />
            <circle cx={pxF(state.f)} cy={pyL(loaded(state.f) - L0)} r={4.5} fill={deformed ? TPAL.warn : TPAL.ok} stroke="#ffffff" strokeWidth={1.3} />
            <text x={gx + gw} y={gy + 14} textAnchor="end" fontSize={9} fill={TPAL.muted}>
              F (N)
            </text>

            {/* Barra inferior de carga (− 1 N / lectura / + 1 N) */}
            <g>
              <g
                role="button"
                tabIndex={state.f > 0 ? 0 : -1}
                aria-label="Quitar 1 N de carga"
                aria-disabled={state.f <= 0}
                data-notebook-interactive="true"
                style={{ cursor: state.f > 0 ? "pointer" : "default", opacity: state.f > 0 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.f > 0) changeF(state.f - 1);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.f > 0) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeF(state.f - 1);
                  }
                }}
              >
                <rect x={114} y={268} width={70} height={28} rx={7} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.4} />
                <text x={149} y={286} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  − 1 N
                </text>
              </g>
              <g pointerEvents="none">
                <rect x={192} y={268} width={96} height={28} rx={7} fill={deformed ? TPAL.warnSoft : TPAL.okSoft} stroke={deformed ? TPAL.warn : TPAL.ok} strokeWidth={1.4} />
                <text x={240} y={286} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink}>
                  {`${state.f} N`}
                </text>
              </g>
              <g
                role="button"
                tabIndex={state.f < 10 ? 0 : -1}
                aria-label="Añadir 1 N de carga"
                aria-disabled={state.f >= 10}
                data-notebook-interactive="true"
                style={{ cursor: state.f < 10 ? "pointer" : "default", opacity: state.f < 10 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.f < 10) changeF(state.f + 1);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.f < 10) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeF(state.f + 1);
                  }
                }}
              >
                <rect x={296} y={268} width={70} height={28} rx={7} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.4} />
                <text x={331} y={286} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  + 1 N
                </text>
              </g>
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}

function oY(y: number) {
  return y + 54;
}
