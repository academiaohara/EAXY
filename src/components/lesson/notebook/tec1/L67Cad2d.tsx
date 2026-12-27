"use client";

import { useState, type KeyboardEvent } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, DimLine, ForceArrow, TPAL, TecDefs, ToggleChip, q, useTecId } from "./dibujo-tec";

/** Tecnología 1.º ESO · 10 Comunicación y difusión de ideas · 2. Dibujo asistido por ordenador (CAD) en 2D. */

/** Reto: placa de 120 × 70 mm con una matriz centrada de 15 agujeros, lo más separados posible y con el centro de cada uno a 10 mm o más del borde. */
export const PLATE = { w: 120, h: 70 };
export const MIN_EDGE = 10;
export const HOLES = 15;
export const margin = (cols: number, rows: number, step: number) => Math.min(PLATE.w / 2 - ((cols - 1) * step) / 2, PLATE.h / 2 - ((rows - 1) * step) / 2);

type State = { cols: number; rows: number; step: number; checked: boolean };
const INITIAL: State = { cols: 3, rows: 2, step: 15, checked: false };
const inRange = (v: unknown, lo: number, hi: number, step = 1) => typeof v === "number" && v >= lo && v <= hi && (v - lo) % step === 0;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    cols: inRange(s.cols, 1, 6) ? (s.cols as number) : INITIAL.cols,
    rows: inRange(s.rows, 1, 4) ? (s.rows as number) : INITIAL.rows,
    step: inRange(s.step, 5, 30, 5) ? (s.step as number) : INITIAL.step,
    checked: s.checked === true,
  };
};

export function checkPlate(cols: number, rows: number, step: number) {
  const n = cols * rows;
  const m = margin(cols, rows, step);
  if (n !== HOLES) return { ok: false, message: `Hay ${cols} · ${rows} = ${n} agujeros y el plano pide ${HOLES}.` };
  if (m < MIN_EDGE) return { ok: false, message: `El centro de un agujero queda a ${num(m)} mm del borde; el mínimo es ${MIN_EDGE} mm.` };
  if (m > MIN_EDGE) return { ok: false, message: `Cumple, pero se pueden separar más: el agujero más cercano al borde está a ${num(m)} mm.` };
  return { ok: true, message: `Conseguido: ${cols} columnas por ${rows} filas a ${step} mm. Los agujeros de los extremos quedan justo a ${MIN_EDGE} mm del borde.` };
}

/** Escala del dibujo del reto: píxeles por milímetro y esquina de la placa. */
const K = 2.4;
const X0 = q(240 - (PLATE.w * K) / 2);
const Y0 = 46;

function CoordinatesScene({ beat }: { beat: number }) {
  const id = useTecId();
  // Placa 120×70 mm a escala 2,5 px/mm en [86..386] × [78..253]
  const px = 86;
  const py = 78;
  const pw = 300;
  const ph = 175;
  const ox = px;
  const oy = py + ph;
  const hx = q(ox + 20 * 2.5);
  const hy = q(oy - 15 * 2.5);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Placa de 120 por 70 milímetros con un agujero en 20, 15">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="CAD 2D · coordenadas X, Y" />

      {/* Rejilla interna en mm */}
      <rect x={px} y={py} width={pw} height={ph} fill={`url(#${id}-blueprint)`} stroke={TPAL.blueprint} strokeWidth={2} />
      {[30, 60, 90].map((mm) => (
        <line key={`gx-${mm}`} x1={q(ox + mm * 2.5)} x2={q(ox + mm * 2.5)} y1={py} y2={oy} stroke={TPAL.blueprintGrid} strokeWidth={0.9} />
      ))}
      {[20, 40, 60].map((mm) => (
        <line key={`gy-${mm}`} x1={px} x2={px + pw} y1={q(oy - mm * 2.5)} y2={q(oy - mm * 2.5)} stroke={TPAL.blueprintGrid} strokeWidth={0.9} />
      ))}

      {beat >= 1 && (
        <g>
          {/* Ejes cartesianos desde (0,0) */}
          <ForceArrow x1={ox} y1={oy} x2={ox + pw + 34} y2={oy} label="X" color={TPAL.warn} width={1.8} />
          <ForceArrow x1={ox} y1={oy} x2={ox} y2={py - 28} label="Y" color={TPAL.ok} width={1.8} />

          <circle cx={ox} cy={oy} r={4.5} fill={TPAL.ink} />
          <Badge x={50} y={253} text="(0, 0)" tone="neutral" w={56} />

          <circle cx={px + pw} cy={py} r={4.5} fill={TPAL.blueprintDark} />
          <Badge x={392} y={58} text="(120, 70)" tone="blue" w={70} />
        </g>
      )}

      {beat >= 2 && (
        <g>
          {/* Guías de proyección del agujero */}
          <line x1={hx} x2={hx} y1={oy} y2={hy} stroke={TPAL.ok} strokeWidth={1.3} strokeDasharray="4 3" />
          <line x1={ox} x2={hx} y1={hy} y2={hy} stroke={TPAL.warn} strokeWidth={1.3} strokeDasharray="4 3" />

          {/* Agujero mecanizado con cruz de ejes */}
          <circle cx={hx} cy={hy} r={9.5} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.8} />
          <line x1={hx - 14} x2={hx + 14} y1={hy} y2={hy} stroke={TPAL.ink} strokeWidth={0.9} strokeDasharray="4 2 1 2" />
          <line x1={hx} x2={hx} y1={hy - 14} y2={hy + 14} stroke={TPAL.ink} strokeWidth={0.9} strokeDasharray="4 2 1 2" />

          <DimLine x1={ox} y1={oy} x2={hx} y2={oy} label="X = 20 mm" offset={22} color={TPAL.warn} />
          <DimLine x1={hx} y1={oy} x2={hx} y2={hy} label="Y = 15 mm" offset={36} color={TPAL.ok} />
          <Badge x={hx + 60} y={hy - 22} text="(20, 15) mm" tone="blue" w={82} />
        </g>
      )}
    </svg>
  );
}

function LayersScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [layers, setLayers] = useState({ contorno: true, ejes: true, cotas: true });
  const toggle = (key: keyof typeof layers) => setLayers((prev) => ({ ...prev, [key]: !prev[key] }));

  const tools = [
    { key: "dibujo", sub: "línea, círculo", color: TPAL.blueprint, x: 24 },
    { key: "edicion", sub: "mover, matriz", color: TPAL.accent, x: 170 },
    { key: "anotacion", sub: "cota, texto", color: TPAL.ok, x: 316 },
  ] as const;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Órdenes de CAD e inspector de capas">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="CAD 2D · órdenes y capas" />

      {/* Módulos de barra de herramientas */}
      {tools.map((t) => (
        <g key={t.key}>
          <rect x={t.x} y={36} width={140} height={54} rx={8} fill="#ffffff" stroke={t.color} strokeWidth={1.3} />
          {t.key === "dibujo" && (
            <g>
              <line x1={t.x + 12} y1={72} x2={t.x + 28} y2={52} stroke={t.color} strokeWidth={1.8} />
              <circle cx={t.x + 28} cy={66} r={7} fill="none" stroke={t.color} strokeWidth={1.5} />
            </g>
          )}
          {t.key === "edicion" && (
            <g>
              {[0, 1].map((r) =>
                [0, 1].map((c) => (
                  <rect key={`${r}-${c}`} x={t.x + 14 + c * 11} y={53 + r * 11} width={7} height={7} rx={1.5} fill={`${t.color}44`} stroke={t.color} strokeWidth={1.1} />
                )),
              )}
            </g>
          )}
          {t.key === "anotacion" && (
            <g>
              <line x1={t.x + 12} y1={52} x2={t.x + 12} y2={74} stroke={t.color} strokeWidth={1.1} />
              <line x1={t.x + 32} y1={52} x2={t.x + 32} y2={74} stroke={t.color} strokeWidth={1.1} />
              <line x1={t.x + 12} y1={63} x2={t.x + 32} y2={63} stroke={t.color} strokeWidth={1.7} />
            </g>
          )}
          <text x={t.x + 44} y={58} fontSize={12} fontWeight={700} fill={t.color}>
            {t.key === "edicion" ? "edición" : t.key === "anotacion" ? "anotación" : t.key}
          </text>
          <text x={t.x + 44} y={74} fontSize={10} fill={TPAL.muted}>
            {t.sub}
          </text>
        </g>
      ))}

      {beat >= 1 && (
        <g>
          {/* Pila isométrica de capas */}
          {(
            [
              { key: "contorno", y: 214, color: TPAL.blueprint, label: "contorno" },
              { key: "ejes", y: 174, color: TPAL.warn, label: "ejes" },
              { key: "cotas", y: 134, color: TPAL.ok, label: "cotas" },
            ] as const
          ).map((layer) => {
            const on = layers[layer.key];
            return (
              <g key={layer.key} opacity={on ? 1 : 0.25}>
                <path
                  d={`M56,${layer.y} l86,-22 l86,22 l-86,22 z`}
                  fill="#ffffff"
                  fillOpacity={0.92}
                  stroke={layer.color}
                  strokeWidth={1.5}
                />
                {layer.key === "contorno" && (
                  <path d={`M102,${layer.y} l40,-10 l40,10 l-40,10 z`} fill={`${layer.color}22`} stroke={layer.color} strokeWidth={1.3} />
                )}
                {layer.key === "ejes" && (
                  <line x1={96} y1={layer.y} x2={188} y2={layer.y} stroke={layer.color} strokeWidth={1.3} strokeDasharray="5 3 1 3" />
                )}
                {layer.key === "cotas" && (
                  <g>
                    <line x1={108} y1={layer.y - 6} x2={176} y2={layer.y - 6} stroke={layer.color} strokeWidth={1.4} />
                    <circle cx={142} cy={layer.y - 6} r={2} fill={layer.color} />
                  </g>
                )}
              </g>
            );
          })}

          {/* Vista compuesta a la derecha */}
          <rect x={264} y={108} width={190} height={140} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
          <text x={274} y={124} fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
            PLANO RESULTANTE
          </text>
          {layers.contorno && (
            <g>
              <rect x={294} y={142} width={130} height={72} rx={3} fill={`url(#${id}-blueprint)`} stroke={TPAL.blueprint} strokeWidth={1.8} />
              <circle cx={359} cy={178} r={12} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.6} />
            </g>
          )}
          {layers.ejes && (
            <g>
              <line x1={284} x2={434} y1={178} y2={178} stroke={TPAL.warn} strokeWidth={1.2} strokeDasharray="6 3 1.5 3" />
              <line x1={359} x2={359} y1={134} y2={222} stroke={TPAL.warn} strokeWidth={1.2} strokeDasharray="6 3 1.5 3" />
            </g>
          )}
          {layers.cotas && <DimLine x1={294} y1={214} x2={424} y2={214} label="60 mm" offset={18} color={TPAL.ok} />}

          {/* Chips para encender/apagar cada capa */}
          <ToggleChip
            x={30}
            y={266}
            w={130}
            h={26}
            label={`Contorno: ${layers.contorno ? "ON" : "OFF"}`}
            active={layers.contorno}
            color={TPAL.blueprint}
            ariaLabel="Capa contorno"
            onClick={() => toggle("contorno")}
          />
          <ToggleChip
            x={175}
            y={266}
            w={130}
            h={26}
            label={`Ejes: ${layers.ejes ? "ON" : "OFF"}`}
            active={layers.ejes}
            color={TPAL.warn}
            ariaLabel="Capa ejes"
            onClick={() => toggle("ejes")}
          />
          <ToggleChip
            x={320}
            y={266}
            w={130}
            h={26}
            label={`Cotas: ${layers.cotas ? "ON" : "OFF"}`}
            active={layers.cotas}
            color={TPAL.ok}
            ariaLabel="Capa cotas"
            onClick={() => toggle("cotas")}
          />
        </g>
      )}
    </svg>
  );
}

function PlateChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const m = margin(state.cols, state.rows, state.step);
  const holes = Array.from({ length: state.cols * state.rows }, (_, i) => {
    const c = i % state.cols;
    const r = Math.floor(i / state.cols);
    const x = PLATE.w / 2 + (c - (state.cols - 1) / 2) * state.step;
    const y = PLATE.h / 2 + (r - (state.rows - 1) / 2) * state.step;
    const edge = Math.min(x, PLATE.w - x, y, PLATE.h - y);
    return { x, y, ok: edge >= MIN_EDGE, col: c, row: r };
  });
  const count = state.cols * state.rows;
  const stepCard = (
    x: number,
    title: string,
    value: number,
    display: string,
    ariaLabel: string,
    min: number,
    max: number,
    step: number,
    color: string,
    apply: (next: number) => void,
  ) => {
    const cx = x + 70;
    const onKey = (e: KeyboardEvent<SVGGElement>) => {
      if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault();
        e.stopPropagation();
        apply(Math.min(max, value + step));
      } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        e.preventDefault();
        e.stopPropagation();
        apply(Math.max(min, value - step));
      } else if (e.key === "Home") {
        e.preventDefault();
        e.stopPropagation();
        apply(min);
      } else if (e.key === "End") {
        e.preventDefault();
        e.stopPropagation();
        apply(max);
      }
    };
    return (
      <g key={title}>
        <rect x={x} y={248} width={140} height={50} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
        <text x={cx} y={263} textAnchor="middle" fontSize={9} fontWeight={700} fill={TPAL.muted}>
          {title}
        </text>
        <g
          role="button"
          tabIndex={value > min ? 0 : -1}
          aria-label={`Reducir ${title.toLowerCase()}`}
          aria-disabled={value <= min}
          data-notebook-interactive="true"
          style={{ cursor: value > min ? "pointer" : "default", opacity: value > min ? 1 : 0.45 }}
          onClick={(e) => {
            e.stopPropagation();
            if (value > min) apply(value - step);
          }}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && value > min) {
              e.preventDefault();
              e.stopPropagation();
              apply(value - step);
            }
          }}
        >
          <rect x={x + 8} y={270} width={26} height={20} rx={5} fill="#ffffff" stroke={color} strokeWidth={1.3} />
          <text x={x + 21} y={284} textAnchor="middle" fontSize={12} fontWeight={700} fill={color} pointerEvents="none">
            −
          </text>
        </g>

        <g
          role="button"
          tabIndex={0}
          aria-label={ariaLabel}
          data-notebook-interactive="true"
          style={{ cursor: "ew-resize" }}
          onKeyDown={onKey}
        >
          <rect x={x + 38} y={270} width={64} height={20} rx={5} fill={`${color}18`} stroke={color} strokeWidth={1.1} />
          <text x={cx} y={284} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
            {display}
          </text>
        </g>

        <g
          role="button"
          tabIndex={value < max ? 0 : -1}
          aria-label={`Aumentar ${title.toLowerCase()}`}
          aria-disabled={value >= max}
          data-notebook-interactive="true"
          style={{ cursor: value < max ? "pointer" : "default", opacity: value < max ? 1 : 0.45 }}
          onClick={(e) => {
            e.stopPropagation();
            if (value < max) apply(value + step);
          }}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && value < max) {
              e.preventDefault();
              e.stopPropagation();
              apply(value + step);
            }
          }}
        >
          <rect x={x + 106} y={270} width={26} height={20} rx={5} fill="#ffffff" stroke={color} strokeWidth={1.3} />
          <text x={x + 119} y={284} textAnchor="middle" fontSize={12} fontWeight={700} fill={color} pointerEvents="none">
            +
          </text>
        </g>
      </g>
    );
  };

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: matriz de agujeros en una placa">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="CAD 2D · matriz de taladros" />

      {/* Badges de estado superior derecho */}
      <Badge x={294} y={24} text={`${count} / 15 agujeros`} tone={count === HOLES ? "ok" : "blue"} w={104} />
      <Badge x={410} y={24} text={`borde: ${num(m)} mm`} tone={m >= MIN_EDGE ? (m === MIN_EDGE && count === HOLES ? "ok" : "blue") : "warn"} w={100} />

      {/* Placa metálica 120×70 mm */}
      <rect
        x={X0}
        y={Y0}
        width={q(PLATE.w * K)}
        height={q(PLATE.h * K)}
        rx={4}
        fill={`url(#${id}-steel)`}
        stroke={solved ? TPAL.ok : TPAL.steelStroke}
        strokeWidth={solved ? 2.2 : 1.6}
      />

      {/* Margen de seguridad de 10 mm */}
      <rect
        x={q(X0 + MIN_EDGE * K)}
        y={q(Y0 + MIN_EDGE * K)}
        width={q((PLATE.w - 2 * MIN_EDGE) * K)}
        height={q((PLATE.h - 2 * MIN_EDGE) * K)}
        fill="none"
        stroke={m < MIN_EDGE ? TPAL.warn : TPAL.blueprint}
        strokeWidth={1.2}
        strokeDasharray="5 4"
        strokeOpacity={0.75}
      />

      {/* Agujeros mecanizados */}
      {holes.map((h, i) => {
        const cx = q(X0 + h.x * K);
        const cy = q(Y0 + h.y * K);
        const r = q(3 * K);
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r} fill="#ffffff" stroke={h.ok ? TPAL.ink : TPAL.warn} strokeWidth={1.7} />
            <line x1={q(cx - r - 2)} x2={q(cx + r + 2)} y1={cy} y2={cy} stroke={h.ok ? TPAL.muted : TPAL.warn} strokeWidth={0.8} />
            <line x1={cx} x2={cx} y1={q(cy - r - 2)} y2={q(cy + r + 2)} stroke={h.ok ? TPAL.muted : TPAL.warn} strokeWidth={0.8} />
          </g>
        );
      })}

      {/* Cota dinámica del paso bajo la placa (sin solapar cabecera ni agujeros) */}
      {state.cols > 1 && holes.length >= 2 && (() => {
        const h0 = holes[(state.rows - 1) * state.cols];
        const h1 = holes[(state.rows - 1) * state.cols + 1];
        const x1 = q(X0 + h0.x * K);
        const x2 = q(X0 + h1.x * K);
        const hy = q(Y0 + h0.y * K);
        const botY = q(Y0 + PLATE.h * K);
        return (
          <g>
            <line x1={x1} y1={hy} x2={x1} y2={botY} stroke={TPAL.ok} strokeWidth={0.85} strokeDasharray="3 2" strokeOpacity={0.6} />
            <line x1={x2} y1={hy} x2={x2} y2={botY} stroke={TPAL.ok} strokeWidth={0.85} strokeDasharray="3 2" strokeOpacity={0.6} />
            <DimLine x1={x1} y1={botY} x2={x2} y2={botY} label={`${state.step} mm`} offset={16} color={TPAL.ok} />
          </g>
        );
      })()}

      {stepCard(18, "COLUMNAS", state.cols, `${state.cols}`, `columnas: ${state.cols}`, 1, 6, 1, TPAL.blueprint, (cols) => cols !== state.cols && onSet({ cols }))}
      {stepCard(170, "FILAS", state.rows, `${state.rows}`, `filas: ${state.rows}`, 1, 4, 1, TPAL.accent, (rows) => rows !== state.rows && onSet({ rows }))}
      {stepCard(322, "PASO", state.step, `${state.step} mm`, `paso: ${state.step} mm`, 5, 30, 5, TPAL.ok, (step) => step !== state.step && onSet({ step }))}
    </svg>
  );
}

export default function L67Cad2d() {
  const [state, setState] = useNotebookState("tec1-67", INITIAL, validate);
  const result = state.checked ? checkPlate(state.cols, state.rows, state.step) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Dibujar con coordenadas",
      beats: 3,
      tutor: {
        say: ["En CAD cada punto se escribe con sus coordenadas, así que el dibujo es exacto al milímetro."],
        doubts: [{ id: "origen", label: "¿Dónde está el punto (0, 0)?", message: "Lo eliges tú. En una pieza suele ponerse en una esquina, para que todas las medidas sean positivas." }],
      },
    },
    {
      title: "Herramientas y capas",
      beats: 2,
      tutor: {
        say: ["Unas órdenes crean elementos, otras los modifican y otras los describen."],
        doubts: [{ id: "ventaja", label: "¿Qué gano frente al dibujo a mano?", message: "Si cambias una medida, el dibujo se actualiza sin borrar nada, y el mismo archivo sirve para la máquina de corte." }],
      },
    },
    {
      title: "Reparte los agujeros",
      done: solved,
      tutor: {
        say: ["Una matriz repite un elemento en filas y columnas con un paso fijo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "15 agujeros en una placa más larga que ancha: más columnas que filas. Luego sube el paso hasta que los extremos toquen el límite de 10 mm." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-67" title="Dibujo asistido por ordenador (CAD) en 2D" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; cada punto con su X y su Y">Dibujar con coordenadas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El CAD (diseño asistido por ordenador) dibuja planos con precisión de milímetros. En 2D se trabaja en un plano, como en dibujo técnico.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada punto se define por sus coordenadas X e Y medidas desde un origen. La placa empieza en (0, 0) y llega a (120, 70).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El agujero está en (20, 15): 20 mm a la derecha y 15 mm hacia arriba desde la esquina.</p>
                  </Reveal>
                </div>
                <div>
                  <CoordinatesScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; dibujo, edición y anotación">Herramientas y capas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dibujo: línea, rectángulo, círculo, arco. Edición: mover, copiar, girar, simetría y matriz, que repite un elemento en filas y columnas. Anotación: cotas y textos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las capas separan contorno, ejes y cotas, y se muestran u ocultan por separado. Al cambiar una cota, el dibujo se actualiza solo.</p>
                    <Note tone="blue">Las decisiones de diseño siguen siendo tuyas: el programa solo dibuja lo que le pides.</Note>
                  </Reveal>
                </div>
                <div>
                  <LayersScene beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reparte los agujeros</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La placa mide 120 × 70 mm y lleva una matriz centrada de 15 agujeros. Sepáralos todo lo posible, pero sin que el centro de ninguno quede a menos de 10 mm del borde.</p>
                <p className="nb-caption">Ajusta columnas, filas y paso con los botones − / +. La zona discontinua marca los 10 mm de borde.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <PlateChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
