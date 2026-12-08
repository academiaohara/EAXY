"use client";

import {
  useId,
  useState,
  type ReactNode,
  type PointerEvent,
  type KeyboardEvent,
} from "react";
import { MathRenderer } from "@/components/lesson/MathRenderer";
import { useSprite } from "@/components/lesson/anim/sprite";
import { useNotebookState } from "./state";

export const INK = {
  blue: "#264e82",
  purple: "#71508c",
  green: "#27735b",
  red: "#b34e49",
  amber: "#ad7930",
  muted: "#67788a",
};

export function Formula({ tex }: { tex: string }) {
  return (
    <div className="nb-formula">
      <MathRenderer text={tex} display className="nb-math" />
    </div>
  );
}

export function Note({
  children,
  tone = "purple",
}: {
  children: ReactNode;
  tone?: "purple" | "green" | "red" | "blue";
}) {
  return <aside className={`nb-note nb-note-${tone}`}>{children}</aside>;
}

export function PageHeading({
  children,
  eyebrow,
}: {
  children: ReactNode;
  eyebrow?: string;
}) {
  return (
    <header className="nb-page-heading">
      {eyebrow && <p className="nb-eyebrow">{eyebrow}</p>}
      <h2>{children}</h2>
    </header>
  );
}

export function EditableNumber({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const [invalid, setInvalid] = useState(false);
  const errorId = useId();
  const commit = () => {
    if (draft === null) return;
    const cleaned = draft.trim().replace(",", ".");
    const next = cleaned === "" ? NaN : Number(cleaned);
    if (Number.isFinite(next) && next >= min && next <= max) {
      onChange(next);
      setInvalid(false);
      setDraft(null);
    } else {
      setInvalid(true);
    }
  };
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    event.stopPropagation();
    if (event.key === "Enter") {
      event.preventDefault();
      commit();
    }
    if (event.key === "Escape") {
      setDraft(null);
      setInvalid(false);
    }
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      onChange(
        Math.min(
          max,
          Math.max(
            min,
            Number(
              (value + (event.key === "ArrowUp" ? step : -step)).toFixed(8),
            ),
          ),
        ),
      );
      setDraft(null);
      setInvalid(false);
    }
  };
  return (
    <label className="nb-number" data-notebook-interactive="true">
      <span>{label}</span>
      <input
        aria-label={label}
        inputMode="decimal"
        value={draft ?? String(value).replace(".", ",")}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? errorId : undefined}
        onChange={(event) => {
          setDraft(event.target.value);
          setInvalid(false);
        }}
        onKeyDown={onKeyDown}
        onBlur={commit}
      />
      {invalid && (
        <small id={errorId} role="alert">
          Entre {min} y {max}. Esc para deshacer.
        </small>
      )}
    </label>
  );
}

export function WorkedSteps({
  id,
  steps,
}: {
  id: string;
  steps: { tex: string; reason: string }[];
}) {
  const [state, setState] = useNotebookState(
    `worked:${id}`,
    { step: 0 },
    (raw) => {
      const step = Number((raw as { step?: number })?.step);
      return {
        step: Number.isFinite(step)
          ? Math.max(0, Math.min(steps.length - 1, Math.trunc(step)))
          : 0,
      };
    },
  );
  const current = Math.min(state.step, steps.length - 1);
  return (
    <section
      className="nb-worked"
      aria-label="Desarrollo paso a paso"
      data-notebook-interactive="true"
    >
      <ol>
        {steps.slice(0, current + 1).map((step, index) => (
          <li key={index} aria-current={index === current ? "step" : undefined}>
            <Formula tex={step.tex} />
            <p>{step.reason}</p>
          </li>
        ))}
      </ol>
      <div className="nb-controls">
        <button
          disabled={current === 0}
          onClick={() => setState({ step: current - 1 })}
        >
          Paso anterior
        </button>
        <span>
          {current + 1} / {steps.length}
        </span>
        <button
          disabled={current === steps.length - 1}
          onClick={() => setState({ step: current + 1 })}
        >
          Siguiente paso
        </button>
        {current < steps.length - 1 && (
          <button onClick={() => setState({ step: steps.length - 1 })}>
            Ver todo
          </button>
        )}
      </div>
    </section>
  );
}

/** Números de los ejes como en un libro: coma decimal y signo menos tipográfico. */
const axisNumber = (v: number) =>
  v.toLocaleString("es-ES", { maximumFractionDigits: 4, useGrouping: false }).replace("-", "−");

export type Plot = {
  x: (value: number) => number;
  y: (value: number) => number;
  unx: (pixel: number) => number;
  uny: (pixel: number) => number;
  path: (fn: (x: number) => number) => string;
  left: number;
  right: number;
  top: number;
  bottom: number;
};

export function CartesianPlane({
  label,
  xMin,
  xMax,
  yMin,
  yMax,
  xLabel = "x",
  yLabel = "y",
  children,
}: {
  label: string;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  /** Nombre de los ejes (por ejemplo, t y e en un problema de movimiento). */
  xLabel?: string;
  yLabel?: string;
  children: (plot: Plot) => ReactNode;
}) {
  const clip = useId().replace(/:/g, "");
  const left = 48,
    right = 456,
    top = 26,
    bottom = 280;
  const x = (v: number) => left + ((v - xMin) / (xMax - xMin)) * (right - left);
  const y = (v: number) =>
    bottom - ((v - yMin) / (yMax - yMin)) * (bottom - top);
  const unx = (v: number) =>
    xMin + ((v - left) / (right - left)) * (xMax - xMin);
  const uny = (v: number) =>
    yMin + ((bottom - v) / (bottom - top)) * (yMax - yMin);
  const path = (fn: (value: number) => number) => {
    let drawing = false;
    return Array.from({ length: 241 }, (_, i) => {
      const vx = xMin + (i / 240) * (xMax - xMin),
        vy = fn(vx);
      if (!Number.isFinite(vy)) {
        drawing = false;
        return "";
      }
      const segment = `${drawing ? "L" : "M"}${x(vx).toFixed(2)},${y(vy).toFixed(2)}`;
      drawing = true;
      return segment;
    }).join(" ");
  };
  const ticks = (min: number, max: number) => {
    const raw = (max - min) / 8;
    const magnitude = 10 ** Math.floor(Math.log10(raw));
    const step =
      [1, 2, 5, 10].map((v) => v * magnitude).find((v) => v >= raw) ??
      magnitude;
    return Array.from(
      {
        length: Math.min(
          30,
          Math.floor(max / step) - Math.ceil(min / step) + 1,
        ),
      },
      (_, i) => Number(((Math.ceil(min / step) + i) * step).toFixed(6)),
    );
  };
  const xZero = x(Math.min(xMax, Math.max(xMin, 0))),
    yZero = y(Math.min(yMax, Math.max(yMin, 0)));
  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="group"
      aria-label={label}
      data-notebook-interactive="true"
    >
      <title>{label}</title>
      <defs>
        <clipPath id={clip}>
          <rect
            x={left - 12}
            y={top - 12}
            width={right - left + 24}
            height={bottom - top + 24}
          />
        </clipPath>
      </defs>
      {ticks(xMin, xMax).map((v) => (
        <g key={`x${v}`}>
          <line
            x1={x(v)}
            y1={top}
            x2={x(v)}
            y2={bottom}
            stroke="#bed0e3"
            strokeOpacity=".6"
          />
          <text
            x={x(v)}
            y={bottom + 24}
            textAnchor="middle"
            fontSize="16"
            fill={INK.muted}
          >
            {axisNumber(v)}
          </text>
        </g>
      ))}
      {ticks(yMin, yMax).map((v) => (
        <g key={`y${v}`}>
          <line
            x1={left}
            y1={y(v)}
            x2={right}
            y2={y(v)}
            stroke="#bed0e3"
            strokeOpacity=".6"
          />
          <text
            x={left - 10}
            y={y(v) + 5}
            textAnchor="end"
            fontSize="16"
            fill={INK.muted}
          >
            {axisNumber(v)}
          </text>
        </g>
      ))}
      <path
        d={`M${left},${yZero}H${right} M${xZero},${top}V${bottom}`}
        fill="none"
        stroke={INK.blue}
        strokeWidth="1.5"
      />
      <text
        x={xLabel.length > 2 ? right : right + 8}
        y={xLabel.length > 2 ? yZero - 10 : yZero - 8}
        textAnchor={xLabel.length > 2 ? "end" : "start"}
        fontSize={xLabel.length > 2 ? 15 : 18}
        fill={INK.blue}
      >
        {xLabel}
      </text>
      <text x={xZero + 10} y={top - 8} fontSize="18" fill={INK.blue}>
        {yLabel}
      </text>
      <g clipPath={`url(#${clip})`}>
        {children({ x, y, unx, uny, path, left, right, top, bottom })}
      </g>
    </svg>
  );
}

/** One SVG coordinate conversion for pointer input; arrows offer the same operation. */
export function DraggablePoint({
  x,
  y,
  label,
  onMove,
  color = INK.purple,
  step = 1,
}: {
  x: number;
  y: number;
  label: string;
  onMove: (x: number, y: number) => void;
  color?: string;
  step?: number;
}) {
  const move = (event: PointerEvent<SVGGElement>) => {
    const svg = event.currentTarget.ownerSVGElement;
    const matrix = svg?.getScreenCTM();
    if (!svg || !matrix) return;
    const point = svg.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    const local = point.matrixTransform(matrix.inverse());
    onMove(local.x, local.y);
  };
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      className="nb-drag-point"
      data-notebook-interactive="true"
      onPointerDown={(event) => {
        event.preventDefault();
        event.stopPropagation();
        event.currentTarget.focus();
        event.currentTarget.setPointerCapture(event.pointerId);
        move(event);
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.preventDefault();
          move(event);
        }
      }}
      onPointerUp={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId))
          event.currentTarget.releasePointerCapture(event.pointerId);
      }}
      onKeyDown={(event) => {
        if (
          !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(
            event.key,
          )
        )
          return;
        event.preventDefault();
        event.stopPropagation();
        const amount = step * (event.shiftKey ? 10 : 1);
        onMove(
          x +
            (event.key === "ArrowRight"
              ? amount
              : event.key === "ArrowLeft"
                ? -amount
                : 0),
          y +
            (event.key === "ArrowDown"
              ? amount
              : event.key === "ArrowUp"
                ? -amount
                : 0),
        );
      }}
    >
      <circle cx={x} cy={y} r="19" fill="transparent" />
      <circle
        className="nb-point-ring"
        cx={x}
        cy={y}
        r="10"
        fill="none"
        stroke={color}
        strokeOpacity=".25"
        strokeWidth="2"
      />
      <circle
        cx={x}
        cy={y}
        r="5"
        fill={color}
        stroke="#fffef7"
        strokeWidth="2"
      />
    </g>
  );
}

/**
 * Dibujo PNG estilo cuaderno dentro de un SVG de libreta. Mientras el PNG no
 * exista en `public/`, muestra `fallback` (reserva vectorial obligatoria).
 * Siempre lleva `pointerEvents="none"` para no interferir con `DraggablePoint`.
 */
export function Sketch({
  src,
  x,
  y,
  w,
  h = w,
  opacity = 1,
  rotate = 0,
  fallback,
}: {
  /** Ruta pública del PNG, p. ej. `/lesson/notebook/proporcionalidad-2eso/balon.png`. */
  src: string;
  /** Centro del dibujo en coordenadas del viewBox SVG. */
  x: number;
  y: number;
  /** Ancho en unidades del lienzo (el PNG se ajusta dentro sin deformarse). */
  w: number;
  /** Alto en unidades del lienzo (por defecto igual que `w`). */
  h?: number;
  opacity?: number;
  /** Giro en grados alrededor del centro `(x, y)`. */
  rotate?: number;
  /** Dibujo vectorial de reserva mientras no exista el PNG. */
  fallback: ReactNode;
}) {
  const ok = useSprite(src);
  const transform = rotate ? `rotate(${rotate} ${x} ${y})` : undefined;
  return (
    <g pointerEvents="none" opacity={opacity} transform={transform}>
      {ok ? (
        <image
          href={src}
          x={x - w / 2}
          y={y - h / 2}
          width={w}
          height={h}
          preserveAspectRatio="xMidYMid meet"
          data-sketch={src}
        />
      ) : (
        fallback
      )}
    </g>
  );
}
