"use client";

import { useId, type ReactNode } from "react";
import { DraggablePoint } from "../primitives";
import { hsub } from "../svg-sub";
import { CAL, q } from "./dibujo";

/**
 * Graficador de Cálculo: una gráfica de funciones en el marco 480 × 320 de la hoja y las piezas que se le ponen encima
 * (curvas con asíntotas, rectas, puntos, bandas ε–δ, áreas, rectángulos de Riemann y puntos que se arrastran por la
 * curva). Todas reciben el mismo objeto `Ejes`, que convierte coordenadas de la función a píxeles y al revés.
 * Uso: `<Grafica vista={…}>{(e) => <><Curva e={e} f={…} /><ArrastreX e={e} … /></>}</Grafica>`.
 */

export type Fn = (x: number) => number;

export type Vista = { xMin: number; xMax: number; yMin: number; yMax: number };

/** Marca de un eje con su rótulo propio (π/2, x₀, a…), en vez de la numeración automática. */
export type Marca = { v: number; label: string };

export type Ejes = {
  X: (v: number) => number;
  Y: (v: number) => number;
  unX: (px: number) => number;
  unY: (py: number) => number;
  vista: Vista;
  left: number;
  right: number;
  top: number;
  bottom: number;
};

export type Area = { left: number; right: number; top: number; bottom: number };

const DEFAULT_AREA: Area = { left: 40, right: 466, top: 16, bottom: 292 };

const tickNumber = (v: number) =>
  v.toLocaleString("es-ES", { maximumFractionDigits: 3, useGrouping: false }).replace("-", "−");

function autoTicks(min: number, max: number): Marca[] {
  const raw = (max - min) / 8;
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map((v) => v * magnitude).find((v) => v >= raw) ?? magnitude;
  const first = Math.ceil(min / step);
  const count = Math.min(30, Math.floor(max / step) - first + 1);
  return Array.from({ length: Math.max(0, count) }, (_, i) => {
    const v = Number(((first + i) * step).toFixed(6));
    return { v, label: tickNumber(v) };
  }).filter((m) => m.v !== 0);
}

/** Ejes a partir de la vista y del rectángulo de dibujo. */
export function ejes(vista: Vista, area: Area = DEFAULT_AREA): Ejes {
  const { left, right, top, bottom } = area;
  const X = (v: number) => left + ((v - vista.xMin) / (vista.xMax - vista.xMin)) * (right - left);
  const Y = (v: number) => bottom - ((v - vista.yMin) / (vista.yMax - vista.yMin)) * (bottom - top);
  const unX = (px: number) => vista.xMin + ((px - left) / (right - left)) * (vista.xMax - vista.xMin);
  const unY = (py: number) => vista.yMin + ((bottom - py) / (bottom - top)) * (vista.yMax - vista.yMin);
  return { X, Y, unX, unY, vista, left, right, top, bottom };
}

/**
 * Trazado de f entre `from` y `to`. Corta el trazo donde f no existe y en los saltos de una asíntota vertical
 * (dos muestras seguidas a más de una altura de la gráfica), para no unir +∞ con −∞.
 */
export function trazado(e: Ejes, f: Fn, from = e.vista.xMin, to = e.vista.xMax, samples = 360): string {
  const span = e.vista.yMax - e.vista.yMin;
  const lo = e.vista.yMin - 2 * span;
  const hi = e.vista.yMax + 2 * span;
  let d = "";
  let drawing = false;
  let prev = NaN;
  for (let i = 0; i <= samples; i += 1) {
    const x = from + (i / samples) * (to - from);
    const y = f(x);
    if (!Number.isFinite(y) || y < lo || y > hi || (drawing && Math.abs(y - prev) > span)) {
      drawing = false;
      prev = y;
      if (Number.isFinite(y) && y >= lo && y <= hi) {
        d += `M${q(e.X(x))},${q(e.Y(y))}`;
        drawing = true;
      }
      continue;
    }
    d += `${drawing ? "L" : "M"}${q(e.X(x))},${q(e.Y(y))}`;
    drawing = true;
    prev = y;
  }
  return d;
}

/** Gráfica con cuadrícula suave, ejes con flecha y marcas (automáticas o con rótulo propio). */
export function Grafica({
  label,
  vista,
  area = DEFAULT_AREA,
  xLabel = "x",
  yLabel = "y",
  xMarcas,
  yMarcas,
  sinCuadricula = false,
  interactive = false,
  overlay,
  children,
}: {
  label: string;
  vista: Vista;
  area?: Area;
  xLabel?: string;
  yLabel?: string;
  xMarcas?: Marca[];
  yMarcas?: Marca[];
  sinCuadricula?: boolean;
  /** Hay algo que se arrastra o se pulsa en el dibujo. */
  interactive?: boolean;
  /** Lo que va encima y fuera del recorte (tarjetas de lectura, botones). */
  overlay?: (e: Ejes) => ReactNode;
  children: (e: Ejes) => ReactNode;
}) {
  const clip = useId().replace(/:/g, "");
  const e = ejes(vista, area);
  const xs = xMarcas ?? autoTicks(vista.xMin, vista.xMax);
  const ys = yMarcas ?? autoTicks(vista.yMin, vista.yMax);
  const x0 = q(e.X(Math.min(vista.xMax, Math.max(vista.xMin, 0))));
  const y0 = q(e.Y(Math.min(vista.yMax, Math.max(vista.yMin, 0))));
  const xAxisVisible = vista.yMin <= 0 && vista.yMax >= 0;
  const yAxisVisible = vista.xMin <= 0 && vista.xMax >= 0;
  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role={interactive ? "group" : "img"}
      aria-label={label}
      {...(interactive ? { "data-notebook-interactive": "true" } : {})}
    >
      <title>{label}</title>
      <defs>
        <clipPath id={clip}>
          <rect x={e.left} y={e.top} width={e.right - e.left} height={e.bottom - e.top} />
        </clipPath>
      </defs>
      {!sinCuadricula &&
        xs.map((m) => (
          <line key={`gx${m.v}`} x1={q(e.X(m.v))} y1={e.top} x2={q(e.X(m.v))} y2={e.bottom} stroke={CAL.grid} strokeWidth={1} />
        ))}
      {!sinCuadricula &&
        ys.map((m) => (
          <line key={`gy${m.v}`} x1={e.left} y1={q(e.Y(m.v))} x2={e.right} y2={q(e.Y(m.v))} stroke={CAL.grid} strokeWidth={1} />
        ))}
      {/* Ejes con flecha */}
      <line x1={e.left} y1={y0} x2={e.right + 4} y2={y0} stroke={CAL.axis} strokeWidth={1.4} />
      <polygon points={`${e.right + 10},${y0} ${e.right + 2},${y0 - 4} ${e.right + 2},${y0 + 4}`} fill={CAL.axis} />
      <line x1={x0} y1={e.bottom} x2={x0} y2={e.top - 4} stroke={CAL.axis} strokeWidth={1.4} />
      <polygon points={`${x0},${e.top - 10} ${x0 - 4},${e.top - 2} ${x0 + 4},${e.top - 2}`} fill={CAL.axis} />
      <text x={e.right + 6} y={y0 - 8} fontSize={14} fontStyle="italic" fill={CAL.axis} textAnchor="end">
        {hsub(xLabel)}
      </text>
      <text x={x0 + 8} y={e.top + 4} fontSize={14} fontStyle="italic" fill={CAL.axis}>
        {hsub(yLabel)}
      </text>
      {xs.map((m) => (
        <g key={`tx${m.v}`}>
          <line x1={q(e.X(m.v))} y1={y0 - 3} x2={q(e.X(m.v))} y2={y0 + 3} stroke={CAL.axis} strokeWidth={1.2} />
          <text x={q(e.X(m.v))} y={Math.min(e.bottom + 18, y0 + 17)} textAnchor="middle" fontSize={12} fill={CAL.muted}>
            {hsub(m.label)}
          </text>
        </g>
      ))}
      {ys.map((m) => (
        <g key={`ty${m.v}`}>
          <line x1={x0 - 3} y1={q(e.Y(m.v))} x2={x0 + 3} y2={q(e.Y(m.v))} stroke={CAL.axis} strokeWidth={1.2} />
          <text x={Math.max(e.left - 4, x0 - 7)} y={q(e.Y(m.v)) + 4} textAnchor="end" fontSize={12} fill={CAL.muted}>
            {hsub(m.label)}
          </text>
        </g>
      ))}
      {!xAxisVisible || !yAxisVisible ? null : (
        <text x={x0 - 6} y={y0 + 15} textAnchor="end" fontSize={12} fill={CAL.muted}>
          0
        </text>
      )}
      <g clipPath={`url(#${clip})`}>{children(e)}</g>
      {overlay?.(e)}
    </svg>
  );
}

/** Gráfica de una función, con asíntotas verticales cortadas. */
export function Curva({
  e,
  f,
  color = CAL.f,
  width = 2.8,
  dashed = false,
  from,
  to,
  opacity = 1,
}: {
  e: Ejes;
  f: Fn;
  color?: string;
  width?: number;
  dashed?: boolean;
  from?: number;
  to?: number;
  opacity?: number;
}) {
  return (
    <path
      d={trazado(e, f, from ?? e.vista.xMin, to ?? e.vista.xMax)}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={dashed ? "7 5" : undefined}
      opacity={opacity}
    />
  );
}

/** Recta y = y₀ + m·(x − x₀) a lo ancho de la gráfica. */
export function Recta({
  e,
  x0,
  y0,
  m,
  color = CAL.ok,
  width = 2.2,
  dashed = false,
}: {
  e: Ejes;
  x0: number;
  y0: number;
  m: number;
  color?: string;
  width?: number;
  dashed?: boolean;
}) {
  const a = e.vista.xMin;
  const b = e.vista.xMax;
  return (
    <line
      x1={q(e.X(a))}
      y1={q(e.Y(y0 + m * (a - x0)))}
      x2={q(e.X(b))}
      y2={q(e.Y(y0 + m * (b - x0)))}
      stroke={color}
      strokeWidth={width}
      strokeDasharray={dashed ? "7 5" : undefined}
    />
  );
}

/** Recta vertical x = c (asíntota, abscisa de un punto…). */
export function Vertical({ e, x, color = CAL.bad, dashed = true, width = 1.6 }: { e: Ejes; x: number; color?: string; dashed?: boolean; width?: number }) {
  return <line x1={q(e.X(x))} y1={e.top} x2={q(e.X(x))} y2={e.bottom} stroke={color} strokeWidth={width} strokeDasharray={dashed ? "6 5" : undefined} />;
}

/** Recta horizontal y = c. */
export function Horizontal({ e, y, color = CAL.bad, dashed = true, width = 1.6 }: { e: Ejes; y: number; color?: string; dashed?: boolean; width?: number }) {
  return <line x1={e.left} y1={q(e.Y(y))} x2={e.right} y2={q(e.Y(y))} stroke={color} strokeWidth={width} strokeDasharray={dashed ? "6 5" : undefined} />;
}

/** Segmento entre dos puntos de la función. */
export function Segmento({
  e,
  a,
  b,
  color = CAL.g,
  width = 2,
  dashed = false,
}: {
  e: Ejes;
  a: [number, number];
  b: [number, number];
  color?: string;
  width?: number;
  dashed?: boolean;
}) {
  return (
    <line
      x1={q(e.X(a[0]))}
      y1={q(e.Y(a[1]))}
      x2={q(e.X(b[0]))}
      y2={q(e.Y(b[1]))}
      stroke={color}
      strokeWidth={width}
      strokeDasharray={dashed ? "5 4" : undefined}
    />
  );
}

/** Punto de la gráfica: lleno, o hueco si la función no toma ese valor. */
export function Punto({
  e,
  x,
  y,
  color = CAL.p,
  hueco = false,
  r = 4.5,
}: {
  e: Ejes;
  x: number;
  y: number;
  color?: string;
  hueco?: boolean;
  r?: number;
}) {
  return <circle cx={q(e.X(x))} cy={q(e.Y(y))} r={r} fill={hueco ? "#fffef7" : color} stroke={color} strokeWidth={hueco ? 2 : 1.5} />;
}

/** Rótulo en coordenadas de la función, desplazado `dx`, `dy` píxeles. */
export function Rotulo({
  e,
  x,
  y,
  children,
  color = CAL.ink,
  dx = 0,
  dy = 0,
  anchor = "middle",
  size = 13,
  bold = false,
}: {
  e: Ejes;
  x: number;
  y: number;
  children: ReactNode;
  color?: string;
  dx?: number;
  dy?: number;
  anchor?: "start" | "middle" | "end";
  size?: number;
  bold?: boolean;
}) {
  return (
    <text
      x={q(e.X(x) + dx)}
      y={q(e.Y(y) + dy)}
      textAnchor={anchor}
      fontSize={size}
      fontWeight={bold ? 700 : 500}
      fill={color}
      paintOrder="stroke"
      stroke="#fffef7"
      strokeWidth={3}
      style={{ fontVariantNumeric: "tabular-nums" }}
    >
      {hsub(children)}
    </text>
  );
}

/** Banda horizontal entre y₀ e y₁ (la ε de un límite). */
export function BandaY({ e, y0, y1, color = CAL.ok, opacity = 0.14 }: { e: Ejes; y0: number; y1: number; color?: string; opacity?: number }) {
  const top = e.Y(Math.max(y0, y1));
  const bottom = e.Y(Math.min(y0, y1));
  return <rect x={e.left} y={q(top)} width={e.right - e.left} height={q(Math.max(0, bottom - top))} fill={color} opacity={opacity} />;
}

/** Banda vertical entre x₀ y x₁ (la δ de un límite, un intervalo). */
export function BandaX({ e, x0, x1, color = CAL.p, opacity = 0.12 }: { e: Ejes; x0: number; x1: number; color?: string; opacity?: number }) {
  const left = e.X(Math.min(x0, x1));
  const right = e.X(Math.max(x0, x1));
  return <rect x={q(left)} y={e.top} width={q(Math.max(0, right - left))} height={e.bottom - e.top} fill={color} opacity={opacity} />;
}

/** Región entre f y g (por defecto, el eje) de a a b. */
export function AreaEntre({
  e,
  f,
  g = () => 0,
  a,
  b,
  color = CAL.f,
  opacity = 0.18,
  samples = 160,
}: {
  e: Ejes;
  f: Fn;
  g?: Fn;
  a: number;
  b: number;
  color?: string;
  opacity?: number;
  samples?: number;
}) {
  const xs = Array.from({ length: samples + 1 }, (_, i) => a + (i / samples) * (b - a));
  const clampY = (y: number) => Math.max(e.vista.yMin - 1, Math.min(e.vista.yMax + 1, y));
  const upper = xs.map((x) => `${q(e.X(x))},${q(e.Y(clampY(f(x))))}`);
  const lower = xs.reverse().map((x) => `${q(e.X(x))},${q(e.Y(clampY(g(x))))}`);
  return <polygon points={[...upper, ...lower].join(" ")} fill={color} opacity={opacity} />;
}

export type ModoRiemann = "izquierda" | "derecha" | "medio" | "inferior" | "superior";

/** Altura de cada rectángulo de una suma de Riemann en [a, b] con n trozos iguales. */
export function alturasRiemann(f: Fn, a: number, b: number, n: number, modo: ModoRiemann): number[] {
  const h = (b - a) / n;
  return Array.from({ length: n }, (_, i) => {
    const x0 = a + i * h;
    const x1 = x0 + h;
    if (modo === "izquierda") return f(x0);
    if (modo === "derecha") return f(x1);
    if (modo === "medio") return f((x0 + x1) / 2);
    const samples = Array.from({ length: 21 }, (_, k) => f(x0 + (k / 20) * h));
    return modo === "inferior" ? Math.min(...samples) : Math.max(...samples);
  });
}

/** Rectángulos de una suma de Riemann. */
export function Rectangulos({
  e,
  f,
  a,
  b,
  n,
  modo = "izquierda",
  color = CAL.g,
}: {
  e: Ejes;
  f: Fn;
  a: number;
  b: number;
  n: number;
  modo?: ModoRiemann;
  color?: string;
}) {
  const h = (b - a) / n;
  const alturas = alturasRiemann(f, a, b, n, modo);
  return (
    <g>
      {alturas.map((y, i) => {
        const x0 = a + i * h;
        const top = Math.min(e.Y(y), e.Y(0));
        const height = Math.abs(e.Y(y) - e.Y(0));
        return (
          <rect
            key={i}
            x={q(e.X(x0))}
            y={q(top)}
            width={q(e.X(x0 + h) - e.X(x0))}
            height={q(height)}
            fill={color}
            fillOpacity={0.18}
            stroke={color}
            strokeWidth={1.2}
          />
        );
      })}
    </g>
  );
}

/** Coeficientes → polinomio de Taylor en x₀: Σ cₖ (x − x₀)ᵏ. */
export const polinomio = (coefs: readonly number[], x0 = 0): Fn => (x) =>
  coefs.reduce((acc, c, k) => acc + c * (x - x0) ** k, 0);

/** Pendiente numérica de f en x (diferencia centrada). */
export const pendiente = (f: Fn, x: number, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);

/**
 * Punto que se arrastra por la curva: solo se mueve en horizontal y va siempre sobre f. Con las flechas del teclado
 * avanza `paso` (en unidades de x).
 */
export function ArrastreX({
  e,
  x,
  f,
  label,
  onChange,
  min = e.vista.xMin,
  max = e.vista.xMax,
  paso = 0.1,
  color = CAL.p,
}: {
  e: Ejes;
  x: number;
  f: Fn;
  label: string;
  onChange: (x: number) => void;
  min?: number;
  max?: number;
  paso?: number;
  color?: string;
}) {
  const snap = (v: number) => {
    const s = Math.round(v / paso) * paso;
    return Number(Math.min(max, Math.max(min, s)).toFixed(6));
  };
  const y = f(x);
  const px = q(e.X(x));
  const py = q(e.Y(Number.isFinite(y) ? y : 0));
  const pxStep = e.X(paso) - e.X(0);
  return (
    <DraggablePoint
      x={px}
      y={py}
      label={label}
      color={color}
      step={pxStep}
      onMove={(mx) => {
        const next = snap(e.unX(mx));
        if (next !== x) onChange(next);
      }}
    />
  );
}

/** Asa que se arrastra en vertical sobre la abscisa `x` (para elegir un valor: un parámetro, una altura, ε…). */
export function ArrastreY({
  e,
  x,
  y,
  label,
  onChange,
  min = e.vista.yMin,
  max = e.vista.yMax,
  paso = 0.1,
  color = CAL.p,
}: {
  e: Ejes;
  x: number;
  y: number;
  label: string;
  onChange: (y: number) => void;
  min?: number;
  max?: number;
  paso?: number;
  color?: string;
}) {
  const snap = (v: number) => {
    const s = Math.round(v / paso) * paso;
    return Number(Math.min(max, Math.max(min, s)).toFixed(6));
  };
  const pxStep = e.Y(0) - e.Y(paso);
  return (
    <DraggablePoint
      x={q(e.X(x))}
      y={q(e.Y(y))}
      label={label}
      color={color}
      step={pxStep}
      onMove={(_, my) => {
        const next = snap(e.unY(my));
        if (next !== y) onChange(next);
      }}
    />
  );
}

/**
 * Términos de una sucesión: un punto en (n; aₙ) para cada n de `from` a `to`, con un palito hasta el eje si `palos`.
 * Para las sucesiones y las sumas parciales del Tema 3. Los términos que no son finitos no se dibujan.
 */
export function Terminos({
  e,
  a,
  from = 1,
  to,
  color = CAL.f,
  r = 3.6,
  palos = false,
  resaltar,
}: {
  e: Ejes;
  a: (n: number) => number;
  from?: number;
  to: number;
  color?: string;
  r?: number;
  palos?: boolean;
  /** Color por término (por ejemplo, verde si cae dentro de la banda). */
  resaltar?: (n: number, valor: number) => string | undefined;
}) {
  const items: ReactNode[] = [];
  for (let k = from; k <= to; k += 1) {
    const v = a(k);
    if (!Number.isFinite(v)) continue;
    const c = resaltar?.(k, v) ?? color;
    items.push(
      <g key={k}>
        {palos && <line x1={q(e.X(k))} y1={q(e.Y(0))} x2={q(e.X(k))} y2={q(e.Y(v))} stroke={c} strokeWidth={1.2} opacity={0.5} />}
        <circle cx={q(e.X(k))} cy={q(e.Y(v))} r={r} fill={c} stroke="#fffef7" strokeWidth={1} />
      </g>,
    );
  }
  return <g>{items}</g>;
}
