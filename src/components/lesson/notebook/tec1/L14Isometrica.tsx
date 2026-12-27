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
  q,
  TecDefs,
  ToggleChip,
  TPAL,
  useTecId,
} from "./dibujo-tec";

/** Tecnología 1.º ESO · 02 Expresión y comunicación gráfica · 7. Perspectiva isométrica y representación de piezas. */

/** Reto: la misma caja de 60 × 40 × 50 mm, ahora en isométrica. Ejes inclinados 30° sobre la horizontal (120° entre ellos)
 *  y el fondo en verdadera magnitud, 50 mm (sin la reducción de la caballera). */
export const LEN = 60;
export const HEIGHT = 40;
export const DEPTH = 50;

type State = { deg: number; depth: number; checked: boolean };
const INITIAL: State = { deg: 0, depth: 0, checked: false };
const pick = (v: unknown, hi: number) => (typeof v === "number" && Number.isInteger(v) && v % 5 === 0 && v >= 0 && v <= hi ? v : 0);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { deg: pick(s.deg, 60), depth: pick(s.depth, 60), checked: s.checked === true };
};

/** Ángulo entre los dos ejes inclinados. */
export const between = (deg: number) => 180 - 2 * deg;

export function checkIso(deg: number, depth: number) {
  const angleOk = deg === 30;
  const depthOk = depth === DEPTH;
  if (angleOk && depthOk) return { ok: true, message: "Conseguido: ejes a 30° de la horizontal, que forman 120° entre sí, y las tres medidas en verdadera magnitud: 60, 40 y 50 mm." };
  if (!angleOk) return { ok: false, message: `Con ejes a ${deg}° de la horizontal, forman ${between(deg)}° entre sí. En isométrica los tres ejes forman 120°.` };
  if (depth === DEPTH / 2) return { ok: false, message: "Esa es la reducción de la caballera. En isométrica el fondo va en verdadera magnitud, como el largo y el alto." };
  return { ok: false, message: `El fondo dibujado mide ${depth} mm y la caja tiene 50 mm de fondo.` };
}

/** Caja del reto: 1,42 px por mm, esquina inferior delantera en O. */
const K = 1.42;
const O = { x: 244, y: 204 };

function isoCoords(deg: number, l: number, d: number, h: number): [number, number] {
  const t = (deg * Math.PI) / 180;
  const ax = { x: Math.cos(t), y: -Math.sin(t) };
  const ay = { x: -Math.cos(t), y: -Math.sin(t) };
  return [q(O.x + (l * ax.x + d * ay.x) * K), q(O.y + (l * ax.y + d * ay.y - h) * K)];
}

function ShadedIsoBox({
  deg,
  depth,
  topFill,
  rightFill,
  leftFill,
  stroke = TPAL.ink,
}: {
  deg: number;
  depth: number;
  topFill: string;
  rightFill: string;
  leftFill: string;
  stroke?: string;
}) {
  const P = (l: number, d: number, h: number) => isoCoords(deg, l, d, h).join(",");
  return (
    <g pointerEvents="none">
      {/* Aristas traseras ocultas */}
      <line x1={isoCoords(deg, 0, depth, 0)[0]} y1={isoCoords(deg, 0, depth, 0)[1]} x2={isoCoords(deg, LEN, depth, 0)[0]} y2={isoCoords(deg, LEN, depth, 0)[1]} stroke={TPAL.muted} strokeDasharray="3 3" strokeWidth={1} />
      <line x1={isoCoords(deg, LEN, 0, 0)[0]} y1={isoCoords(deg, LEN, 0, 0)[1]} x2={isoCoords(deg, LEN, depth, 0)[0]} y2={isoCoords(deg, LEN, depth, 0)[1]} stroke={TPAL.muted} strokeDasharray="3 3" strokeWidth={1} />
      <line x1={isoCoords(deg, LEN, depth, 0)[0]} y1={isoCoords(deg, LEN, depth, 0)[1]} x2={isoCoords(deg, LEN, depth, HEIGHT)[0]} y2={isoCoords(deg, LEN, depth, HEIGHT)[1]} stroke={TPAL.muted} strokeDasharray="3 3" strokeWidth={1} />
      {/* Caras visibles */}
      <polygon points={[P(0, 0, 0), P(LEN, 0, 0), P(LEN, 0, HEIGHT), P(0, 0, HEIGHT)].join(" ")} fill={rightFill} stroke={stroke} strokeWidth={1.6} strokeLinejoin="round" />
      <polygon points={[P(0, 0, 0), P(0, depth, 0), P(0, depth, HEIGHT), P(0, 0, HEIGHT)].join(" ")} fill={leftFill} stroke={stroke} strokeWidth={1.6} strokeLinejoin="round" />
      <polygon points={[P(0, 0, HEIGHT), P(LEN, 0, HEIGHT), P(LEN, depth, HEIGHT), P(0, depth, HEIGHT)].join(" ")} fill={topFill} stroke={stroke} strokeWidth={1.6} strokeLinejoin="round" />
    </g>
  );
}

export default function L14Isometrica() {
  const svgId = useTecId();
  const [state, setState] = useNotebookState("tec1-14", INITIAL, validate);
  const [sampleShape, setSampleShape] = useState<"hole" | "step">("hole");

  const result = state.checked ? checkIso(state.deg, state.depth) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Tres ejes iguales",
      beats: 3,
      tutor: {
        say: ["Isométrica quiere decir «igual medida»: los tres ejes se tratan igual y forman 120° entre sí."],
        doubts: [{ id: "trazar", label: "¿Cómo trazo los ejes a 30°?", message: "Con el cartabón apoyado en la regla horizontal: su ángulo de 30° da directamente la inclinación." }],
      },
    },
    {
      title: "Caballera frente a isométrica",
      beats: 2,
      tutor: {
        say: ["La caballera es rápida y respeta el frente; la isométrica da una imagen más natural, pero deforma todas las caras."],
        doubts: [{ id: "circulos", label: "¿Qué pasa con los círculos?", message: "En isométrica se convierten en elipses. Para piezas con muchos agujeros suele ser mejor la caballera." }],
      },
    },
    {
      title: "Dibuja la caja en isométrica",
      done: solved,
      tutor: {
        say: ["Arrastra el vértice lateral de profundidad o ajusta inclinación y fondo en los rieles."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Tres ejes que reparten la vuelta: 360° ÷ 3 = 120°. Y aquí no hay reducción." }],
      },
    },
  ];

  const resetAll = () => {
    setSampleShape("hole");
    setState(INITIAL);
  };

  return (
    <Notebook lessonId="tec1-14" title="Perspectiva isométrica y representación de piezas" level="Tecnología; 1.º ESO" pages={pages} onReset={resetAll}>
      {(page, beat) => (
        <L14Body
          svgId={svgId}
          page={page}
          beat={beat}
          state={state}
          setState={setState}
          result={result}
          solved={solved}
          sampleShape={sampleShape}
          setSampleShape={setSampleShape}
        />
      )}
    </Notebook>
  );
}

function L14Body({
  svgId,
  page,
  beat,
  state,
  setState,
  result,
  solved,
  sampleShape,
  setSampleShape,
}: {
  svgId: string;
  page: number;
  beat: number;
  state: State;
  setState: (updater: State | ((prev: State) => State)) => void;
  result: { ok: boolean; message: string } | null;
  solved: boolean;
  sampleShape: "hole" | "step";
  setSampleShape: (v: "hole" | "step") => void;
}) {
  if (page === 0) {
    return (
      <>
        <PageHeading eyebrow="Explicar; ejes a 120°">Tres ejes iguales</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Un eje vertical para el alto y dos inclinados 30° sobre la horizontal para el largo y el fondo.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Los tres forman 120° entre sí: reparten los 360° de la vuelta en tres partes iguales.</p>
            </Reveal>
            <Reveal at={2} beat={beat}>
              <p>Las tres dimensiones se llevan en verdadera magnitud (60, 40 y 50 mm) y se cierran con paralelas a los ejes.</p>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triada de ejes isométricos a 120° y caja en verdadera magnitud">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Ejes isométricos · 120° entre ejes" />

              {/* Triada de ejes */}
              <line x1={O.x} x2={O.x} y1={O.y} y2={48} stroke={TPAL.blueprint} strokeWidth={1.6} />
              <line x1={O.x} x2={q(O.x + 150 * 0.866)} y1={O.y} y2={q(O.y - 75)} stroke={TPAL.blueprint} strokeWidth={1.6} />
              <line x1={O.x} x2={q(O.x - 150 * 0.866)} y1={O.y} y2={q(O.y - 75)} stroke={TPAL.blueprint} strokeWidth={1.6} />
              <line x1={O.x - 56} x2={O.x + 56} y1={O.y} y2={O.y} stroke={TPAL.muted} strokeDasharray="3 3" />

              <Badge x={q(O.x + 68)} y={O.y - 10} text="30°" tone="blue" w={40} />
              {beat >= 1 && (
                <g pointerEvents="none">
                  <Badge x={O.x - 42} y={108} text="120°" tone="warn" w={44} />
                  <Badge x={O.x + 42} y={108} text="120°" tone="warn" w={44} />
                  <Badge x={O.x} y={246} text="120°" tone="warn" w={44} />
                </g>
              )}

              {beat >= 2 && (
                <g pointerEvents="none">
                  <ShadedIsoBox
                    deg={30}
                    depth={DEPTH}
                    topFill={TPAL.woodLight}
                    rightFill={TPAL.woodMid}
                    leftFill={TPAL.woodDark}
                    stroke={TPAL.woodStroke}
                  />
                  <Badge x={360} y={56} text="Sin reducción: 60 · 40 · 50" tone="ok" />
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
        <PageHeading eyebrow="Explicar; cuál conviene">Caballera frente a isométrica</PageHeading>
        <div className="nb-columns">
          <div>
            <Reveal at={0} beat={beat}>
              <p>Caballera: frente sin deformar, fondo a 45° reducido a la mitad. Ideal cuando hay círculos o arcos en el frente.</p>
            </Reveal>
            <Reveal at={1} beat={beat}>
              <p>Isométrica: los tres ejes tienen la misma importancia, pero los círculos se proyectan como elipses.</p>
              <Note tone="blue">Muchos círculos: caballera. Piezas equilibradas con aristas rectas: isométrica.</Note>
            </Reveal>
          </div>
          <div>
            <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparativa entre perspectiva caballera e isométrica">
              <TecDefs id={svgId} />
              <CadBackdrop id={svgId} title="Comparador · elige el tipo de pieza" />

              {/* Panel izquierdo: Caballera */}
              <rect x={24} y={46} width={206} height={206} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <text x={127} y={66} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.blueprint}>
                Caballera (frente real)
              </text>
              {sampleShape === "hole" ? (
                <g pointerEvents="none">
                  <rect x={68} y={96} width={118} height={98} fill={`url(#${svgId}-steel)`} stroke={TPAL.ink} strokeWidth={1.8} />
                  <circle cx={127} cy={145} r={30} fill="#ffffff" stroke={TPAL.ok} strokeWidth={2} />
                  <Badge x={127} y={224} text="Círculo perfecto" tone="ok" />
                </g>
              ) : (
                <g pointerEvents="none">
                  <polygon points="68,194 68,104 114,104 114,148 176,148 176,194" fill={`url(#${svgId}-wood)`} stroke={TPAL.woodStroke} strokeWidth={1.8} />
                  <polygon points="68,104 92,84 138,84 114,104" fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={1.5} />
                  <polygon points="114,148 138,128 200,128 176,148" fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={1.5} />
                  <polygon points="176,148 200,128 200,174 176,194" fill={TPAL.woodDark} stroke={TPAL.woodStroke} strokeWidth={1.5} />
                  <Badge x={127} y={224} text="Fondo reducido 0,5" tone="blue" />
                </g>
              )}

              {/* Panel derecho: Isométrica */}
              {beat >= 1 && (
                <g pointerEvents="none">
                  <rect x={250} y={46} width={206} height={206} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                  <text x={353} y={66} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ok}>
                    Isométrica (ejes 120°)
                  </text>
                  {sampleShape === "hole" ? (
                    <g>
                      <polygon points="294,186 394,132 394,76 294,130" fill={`url(#${svgId}-steel)`} stroke={TPAL.ink} strokeWidth={1.8} />
                      <ellipse cx={344} cy={131} rx={22} ry={34} transform="rotate(-28 344 131)" fill="#ffffff" stroke={TPAL.warn} strokeWidth={2} />
                      <Badge x={353} y={224} text="Círculo → Elipse" tone="warn" />
                    </g>
                  ) : (
                    <g>
                      <polygon points="300,176 353,204 353,168 300,140" fill={TPAL.woodDark} stroke={TPAL.woodStroke} strokeWidth={1.5} />
                      <polygon points="353,204 406,176 406,140 353,168" fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={1.5} />
                      <polygon points="300,140 326,126 379,154 353,168" fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={1.5} />
                      <polygon points="326,126 326,96 379,124 379,154" fill={TPAL.woodDark} stroke={TPAL.woodStroke} strokeWidth={1.5} />
                      <polygon points="326,96 353,82 406,110 379,124" fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={1.5} />
                      <polygon points="379,124 406,110 406,140 379,154" fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={1.5} />
                      <Badge x={353} y={224} text="Volumen equilibrado" tone="ok" />
                    </g>
                  )}
                </g>
              )}

              {beat >= 1 && (
                <>
                  <ToggleChip
                    x={24}
                    y={272}
                    w={196}
                    label="Bloque con agujero"
                    active={sampleShape === "hole"}
                    color={TPAL.blueprint}
                    onClick={() => setSampleShape("hole")}
                  />
                  <ToggleChip
                    x={232}
                    y={272}
                    w={196}
                    label="Escalón en L"
                    active={sampleShape === "step"}
                    color={TPAL.ok}
                    onClick={() => setSampleShape("step")}
                  />
                </>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const [hx, hy] = isoCoords(state.deg, 0, state.depth, 0);

  const dragIsoHandle = (e: PointerEvent<SVGGElement>) => {
    const svg = e.currentTarget.ownerSVGElement;
    const matrix = svg?.getScreenCTM?.();
    if (!svg || !matrix) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const local = pt.matrixTransform(matrix.inverse());
    const dx = Math.max(0, O.x - local.x);
    const dy = Math.max(0, O.y - local.y);
    const rawDeg = dx === 0 && dy === 0 ? 30 : (Math.atan2(dy, dx) * 180) / Math.PI;
    const deg = Math.max(0, Math.min(60, Math.round(rawDeg / 5) * 5));
    const depth = Math.max(0, Math.min(60, Math.round(Math.hypot(dx, dy) / K / 5) * 5));
    setState((s) => (s.deg === deg && s.depth === depth ? s : { deg, depth, checked: false }));
  };

  const betweenDeg = between(state.deg);
  const changeDeg = (next: number) => {
    const clamped = Math.max(0, Math.min(60, Math.round(next / 5) * 5));
    setState((s) => (s.deg === clamped ? s : { ...s, deg: clamped, checked: false }));
  };
  const changeDepth = (next: number) => {
    const clamped = Math.max(0, Math.min(60, Math.round(next / 5) * 5));
    setState((s) => (s.depth === clamped ? s : { ...s, depth: clamped, checked: false }));
  };
  const onDegKey = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 5 : -5;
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
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Dibuja la caja en isométrica</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">La caja mide 60 mm de largo, 40 de alto y 50 de fondo. Inclina los ejes y ajusta el fondo para dibujarla en perspectiva isométrica.</p>
          <p className="nb-caption">Arrastra la esquina lateral de profundidad o usa − / +.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Caja interactiva en perspectiva isométrica">
            <TecDefs id={svgId} />
            <CadBackdrop id={svgId} title="Isométrica · arrastra arista" />

            {/* Pastilla de estado arriba a la derecha */}
            <g pointerEvents="none">
              <rect
                x={234}
                y={15}
                width={228}
                height={20}
                rx={5}
                fill={solved || betweenDeg === 120 ? TPAL.okSoft : TPAL.blueprintSoft}
                stroke={solved || betweenDeg === 120 ? TPAL.ok : TPAL.blueprint}
                strokeWidth={1.2}
              />
              <text
                x={348}
                y={28.5}
                textAnchor="middle"
                fontSize={9.5}
                fontWeight={700}
                fill={solved || betweenDeg === 120 ? TPAL.ok : TPAL.blueprintDark}
              >
                {`Ejes: ${betweenDeg}° · ${state.deg}° · Fondo ${state.depth} mm`}
              </text>
            </g>

            {/* Línea horizontal de referencia y eje vertical */}
            <line x1={O.x - 120} x2={O.x + 120} y1={O.y} y2={O.y} stroke={TPAL.panelBorder} strokeDasharray="3 3" />
            <line x1={O.x} x2={O.x} y1={O.y} y2={O.y - 108} stroke={TPAL.panelBorder} strokeDasharray="3 3" />

            <ShadedIsoBox
              deg={state.deg}
              depth={state.depth}
              topFill={solved ? "#bbf7d0" : TPAL.woodLight}
              rightFill={solved ? TPAL.okSoft : TPAL.woodMid}
              leftFill={solved ? "#86efac" : TPAL.woodDark}
              stroke={solved ? TPAL.ok : TPAL.woodStroke}
            />

            {/* Asa 3D arrastrable en el vértice lateral de fondo */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Arrastrar arista de profundidad isométrica"
              data-notebook-interactive="true"
              style={{ cursor: "grab" }}
              onPointerDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
                e.currentTarget.focus();
                e.currentTarget.setPointerCapture?.(e.pointerId);
                dragIsoHandle(e);
              }}
              onPointerMove={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
                  e.preventDefault();
                  dragIsoHandle(e);
                }
              }}
              onPointerUp={(e) => {
                if (e.currentTarget.hasPointerCapture?.(e.pointerId)) e.currentTarget.releasePointerCapture?.(e.pointerId);
              }}
            >
              <circle cx={hx} cy={hy} r={14} fill="transparent" />
              <circle cx={hx} cy={hy} r={6} fill={solved ? TPAL.ok : TPAL.accent} stroke="#ffffff" strokeWidth={1.6} />
            </g>

            {/* Mando izquierdo: INCLINACIÓN EJES */}
            <g>
              <rect x={20} y={258} width={206} height={42} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <text x={123} y={270} textAnchor="middle" fontSize={8.5} fontWeight={700} fill={TPAL.muted} pointerEvents="none">
                INCLINACIÓN EJES
              </text>
              <g
                role="button"
                tabIndex={state.deg > 0 ? 0 : -1}
                aria-label="Reducir inclinación de los ejes 5 grados"
                aria-disabled={state.deg <= 0}
                data-notebook-interactive="true"
                style={{ cursor: state.deg > 0 ? "pointer" : "default", opacity: state.deg > 0 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.deg > 0) changeDeg(state.deg - 5);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.deg > 0) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeDeg(state.deg - 5);
                  }
                }}
              >
                <rect x={30} y={274} width={54} height={22} rx={5} fill="#f8fafc" stroke={TPAL.accent} strokeWidth={1.2} />
                <text x={57} y={288.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  − 5°
                </text>
              </g>
              <g
                role="button"
                tabIndex={0}
                aria-label={`inclinación de los ejes: ${state.deg}°`}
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
                tabIndex={state.deg < 60 ? 0 : -1}
                aria-label="Aumentar inclinación de los ejes 5 grados"
                aria-disabled={state.deg >= 60}
                data-notebook-interactive="true"
                style={{ cursor: state.deg < 60 ? "pointer" : "default", opacity: state.deg < 60 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.deg < 60) changeDeg(state.deg + 5);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.deg < 60) {
                    e.preventDefault();
                    e.stopPropagation();
                    changeDeg(state.deg + 5);
                  }
                }}
              >
                <rect x={162} y={274} width={54} height={22} rx={5} fill="#f8fafc" stroke={TPAL.accent} strokeWidth={1.2} />
                <text x={189} y={288.5} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.accent} pointerEvents="none">
                  + 5°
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
                tabIndex={state.depth < 60 ? 0 : -1}
                aria-label="Aumentar fondo dibujado 5 mm"
                aria-disabled={state.depth >= 60}
                data-notebook-interactive="true"
                style={{ cursor: state.depth < 60 ? "pointer" : "default", opacity: state.depth < 60 ? 1 : 0.45 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (state.depth < 60) changeDepth(state.depth + 5);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && state.depth < 60) {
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
