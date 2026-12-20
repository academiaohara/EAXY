"use client";

import { useLayoutEffect, useRef, useState, type ReactNode, type SVGProps } from "react";
import { hsub } from "../svg-sub";
import { type Constraint, type Pt } from "./lp";

/** Piezas de dibujo del Tema 1 (Modelos lineales) de Planificación y Control de la Producción. */

export const LEVEL7 = "Planificación de la Producción; Tema 1";

/** Colores del tema: tinta, rejilla y una paleta corta para restricciones y objetivo. */
export const P = {
  ink: "#121a3d",
  muted: "#67788a",
  grid: "#e3e6ec",
  region: "#cfe3f7",
  regionStroke: "#1d5bbf",
  blue: "#1d5bbf",
  orange: "#c2410c",
  green: "#167a3f",
  purple: "#7e3fa0",
  amber: "#b45309",
  red: "#b42318",
  paper: "#fffef7",
  card: "#f6f4ec",
};

/** Redondea a centésimas para que servidor y navegador dibujen igual. */
export const q = (v: number) => Math.round(v * 100) / 100;

/** Marco de una gráfica x–y en la hoja de 480 × 320. */
export type Frame = { ox: number; oy: number; w: number; h: number; xmax: number; ymax: number };

export const frame = (xmax: number, ymax: number, box: Partial<Frame> = {}): Frame => ({
  ox: 52,
  oy: 288,
  w: 380,
  h: 252,
  xmax,
  ymax,
  ...box,
});

export const X = (f: Frame, x: number) => q(f.ox + (x / f.xmax) * f.w);
export const Y = (f: Frame, y: number) => q(f.oy - (y / f.ymax) * f.h);

/** Ejes con rejilla de unidad en unidad y sus nombres. */
export function Axes({
  f,
  xLabel = "x",
  yLabel = "y",
  ticks = true,
  unit = 1,
}: {
  f: Frame;
  xLabel?: string;
  yLabel?: string;
  ticks?: boolean;
  /** Separación de la rejilla y de las marcas, en unidades de los ejes. */
  unit?: number;
}) {
  const xs = Array.from({ length: Math.floor(f.xmax / unit) + 1 }, (_, k) => k * unit);
  const ys = Array.from({ length: Math.floor(f.ymax / unit) + 1 }, (_, k) => k * unit);
  const every = (k: number, max: number) => unit !== 1 || max <= 10 || k % 2 === 0;
  return (
    <g>
      {xs.map((k) => (
        <line key={`gx${k}`} x1={X(f, k)} y1={f.oy} x2={X(f, k)} y2={f.oy - f.h} stroke={P.grid} strokeWidth={1} />
      ))}
      {ys.map((k) => (
        <line key={`gy${k}`} x1={f.ox} y1={Y(f, k)} x2={f.ox + f.w} y2={Y(f, k)} stroke={P.grid} strokeWidth={1} />
      ))}
      <line x1={f.ox} y1={f.oy} x2={f.ox + f.w + 12} y2={f.oy} stroke={P.ink} strokeWidth={1.6} />
      <line x1={f.ox} y1={f.oy} x2={f.ox} y2={f.oy - f.h - 12} stroke={P.ink} strokeWidth={1.6} />
      <text x={f.ox + f.w + 16} y={f.oy + 4} fontSize={14} fill={P.ink}>
        {hsub(xLabel)}
      </text>
      <text x={f.ox - 4} y={f.oy - f.h - 18} fontSize={14} fill={P.ink} textAnchor="middle">
        {hsub(yLabel)}
      </text>
      {ticks &&
        xs
          .filter((k) => k > 0 && every(k, f.xmax))
          .map((k) => (
            <text key={`tx${k}`} x={X(f, k)} y={f.oy + 15} fontSize={11} fill={P.muted} textAnchor="middle">
              {k}
            </text>
          ))}
      {ticks &&
        ys
          .filter((k) => k > 0 && every(k, f.ymax))
          .map((k) => (
            <text key={`ty${k}`} x={f.ox - 8} y={Y(f, k) + 4} fontSize={11} fill={P.muted} textAnchor="end">
              {k}
            </text>
          ))}
    </g>
  );
}

/** Tramo de la recta a·x + b·y = c dentro del marco (null si no lo cruza). */
export function segmentInFrame(k: Pick<Constraint, "a" | "b" | "c">, f: Frame): [Pt, Pt] | null {
  const pts: Pt[] = [];
  const push = (p: Pt) => {
    if (p.x >= -1e-9 && p.x <= f.xmax + 1e-9 && p.y >= -1e-9 && p.y <= f.ymax + 1e-9 && !pts.some((r) => Math.hypot(r.x - p.x, r.y - p.y) < 1e-7))
      pts.push(p);
  };
  if (Math.abs(k.b) > 1e-12) {
    push({ x: 0, y: k.c / k.b });
    push({ x: f.xmax, y: (k.c - k.a * f.xmax) / k.b });
  }
  if (Math.abs(k.a) > 1e-12) {
    push({ x: k.c / k.a, y: 0 });
    push({ x: (k.c - k.b * f.ymax) / k.a, y: f.ymax });
  }
  return pts.length >= 2 ? [pts[0]!, pts[1]!] : null;
}

/** Recta de una restricción con su rótulo junto a un extremo. */
export function ConstraintLine({
  f,
  k,
  color,
  label,
  at = 1,
  dx = 6,
  dy = -6,
  dashed = false,
  opacity = 1,
}: {
  f: Frame;
  k: Pick<Constraint, "a" | "b" | "c">;
  color: string;
  label?: ReactNode;
  /** Extremo junto al que va el rótulo: 0 o 1. */
  at?: 0 | 1;
  dx?: number;
  dy?: number;
  dashed?: boolean;
  opacity?: number;
}) {
  const seg = segmentInFrame(k, f);
  if (!seg) return null;
  const [p0, p1] = seg;
  const end = at === 1 ? p1 : p0;
  return (
    <g opacity={opacity} style={{ transition: "opacity 400ms" }}>
      <line
        x1={X(f, p0.x)}
        y1={Y(f, p0.y)}
        x2={X(f, p1.x)}
        y2={Y(f, p1.y)}
        stroke={color}
        strokeWidth={2.2}
        strokeDasharray={dashed ? "7 5" : undefined}
        strokeLinecap="round"
      />
      {label && (
        <text x={q(X(f, end.x) + dx)} y={q(Y(f, end.y) + dy)} fontSize={13} fill={color}>
          {typeof label === "string" ? hsub(label) : label}
        </text>
      )}
    </g>
  );
}

/** Polígono relleno (región factible). */
export function Region({ f, poly, color = P.region, stroke = P.regionStroke, opacity = 1 }: { f: Frame; poly: Pt[]; color?: string; stroke?: string; opacity?: number }) {
  if (poly.length < 3) return null;
  return (
    <polygon
      points={poly.map((p) => `${X(f, p.x)},${Y(f, p.y)}`).join(" ")}
      fill={color}
      fillOpacity={0.75}
      stroke={stroke}
      strokeWidth={1.4}
      opacity={opacity}
      style={{ transition: "opacity 400ms" }}
    />
  );
}

/** Punto con rótulo. */
export function Dot({ f, p, color = P.ink, label, dx = 8, dy = -8, r = 4.5, hollow = false }: { f: Frame; p: Pt; color?: string; label?: ReactNode; dx?: number; dy?: number; r?: number; hollow?: boolean }) {
  return (
    <g>
      <circle cx={X(f, p.x)} cy={Y(f, p.y)} r={r} fill={hollow ? P.paper : color} stroke={color} strokeWidth={hollow ? 2 : 1} />
      {label && (
        <text x={q(X(f, p.x) + dx)} y={q(Y(f, p.y) + dy)} fontSize={13} fill={color} textAnchor={dx < 0 ? "end" : "start"}>
          {typeof label === "string" ? hsub(label) : label}
        </text>
      )}
    </g>
  );
}

/** Flecha recta en coordenadas de la hoja. */
export function Arrow({ x1, y1, x2, y2, color, width = 2 }: { x1: number; y1: number; x2: number; y2: number; color: string; width?: number }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const head = 9;
  const p = (s: number) => `${q(x2 - head * Math.cos(a + s))},${q(y2 - head * Math.sin(a + s))}`;
  return (
    <g>
      <line x1={q(x1)} y1={q(y1)} x2={q(x2)} y2={q(y2)} stroke={color} strokeWidth={width} strokeLinecap="round" />
      <polygon points={`${q(x2)},${q(y2)} ${p(0.42)} ${p(-0.42)}`} fill={color} />
    </g>
  );
}

/**
 * «q» manuscrita con la barra que cruza el palo: en Caveat la q suelta se
 * confunde con un 9. Ocupa lo mismo que la letra (ojo sobre la línea base,
 * palo hacia abajo) y respeta el `anchor` del texto.
 */
function HandQ({ x, y, size, color, anchor }: { x: number; y: number; size: number; color: string; anchor: "start" | "middle" | "end" }) {
  const s = size;
  const w = 0.6 * s;
  const left = anchor === "middle" ? x - w / 2 : anchor === "end" ? x - w : x;
  const a = (dx: number, dy: number) => `${q(left + dx * s)},${q(y + dy * s)}`;
  return (
    <g fill="none" stroke={color} strokeWidth={q(0.09 * s)} strokeLinecap="round" strokeLinejoin="round" aria-label="q">
      <path d={`M${a(0.38, -0.42)} C${a(0.3, -0.52)} ${a(0.08, -0.5)} ${a(0.03, -0.32)} C${a(0, -0.16)} ${a(0.12, -0.04)} ${a(0.26, -0.08)} C${a(0.34, -0.11)} ${a(0.39, -0.2)} ${a(0.39, -0.3)}`} />
      <path d={`M${a(0.39, -0.46)} C${a(0.39, -0.2)} ${a(0.37, 0.15)} ${a(0.36, 0.44)}`} />
      <path d={`M${a(0.16, 0.16)} L${a(0.6, 0.15)}`} />
    </g>
  );
}

/** «q» que es una variable: ni la de «que» ni la de «máquina». */
const VAR_Q = /(?<!\p{L})q(?!\p{L})/gu;

/**
 * `<text>` que cruza con una barra el palo de cada «q» variable, como en la
 * q manuscrita de {@link HandQ}. SVG no admite dibujos dentro del texto: se
 * mide la letra ya escrita y la barra se pinta encima.
 */
function QText({ children, source, fontSize, fill, ...rest }: SVGProps<SVGTextElement> & { source: string; fontSize: number; fill: string }) {
  const ref = useRef<SVGTextElement>(null);
  const [bars, setBars] = useState<{ x1: number; x2: number; y: number }[]>([]);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !source.match(VAR_Q) || typeof el.getExtentOfChar !== "function") return;
    const measure = () => {
      const next: { x1: number; x2: number; y: number }[] = [];
      // SVG junta los espacios seguidos: las posiciones se cuentan así.
      const shown = (el.textContent ?? "").replace(/\s+/g, " ").replace(/^ /, "");
      const count = el.getNumberOfChars();
      for (const m of shown.matchAll(VAR_Q)) {
        if (m.index >= count) break;
        let box: DOMRect;
        try {
          box = el.getExtentOfChar(m.index);
        } catch {
          break;
        }
        const stem = box.x + box.width * 0.68;
        const y = box.y + box.height * 0.78;
        next.push({ x1: q(stem - 0.22 * fontSize), x2: q(stem + 0.24 * fontSize), y: q(y) });
      }
      setBars(next);
    };
    measure();
    // La fuente manuscrita puede llegar después: se vuelve a medir con ella.
    let alive = true;
    document.fonts?.ready.then(() => alive && measure());
    return () => {
      alive = false;
    };
  }, [source, fontSize, rest.x, rest.y]);
  return (
    <>
      <text ref={ref} fontSize={fontSize} fill={fill} {...rest}>
        {children}
      </text>
      {(source.match(VAR_Q) ? bars : []).map((b, k) => (
        <line key={k} x1={b.x1} y1={b.y} x2={b.x2} y2={b.y} stroke={fill} strokeWidth={q(0.08 * fontSize)} strokeLinecap="round" />
      ))}
    </>
  );
}

/** Texto en la hoja, con subíndices escritos con `_`. */
export function Label({ x, y, children, color = P.ink, size = 13, anchor = "start", weight }: { x: number; y: number; children: string; color?: string; size?: number; anchor?: "start" | "middle" | "end"; weight?: number }) {
  if (children === "q") return <HandQ x={x} y={y} size={size} color={color} anchor={anchor} />;
  return (
    <QText source={children} x={q(x)} y={q(y)} fontSize={size} fill={color} textAnchor={anchor} fontWeight={weight}>
      {hsub(children)}
    </QText>
  );
}

/** Tabla de celdas (matriz de costes, asignación, transporte). */
export function Grid({
  x,
  y,
  cw,
  ch,
  rows,
  cols,
  cells,
  highlight = [],
  head = P.card,
  hi = "#fde7c7",
}: {
  x: number;
  y: number;
  cw: number;
  ch: number;
  rows: string[];
  cols: string[];
  cells: string[][];
  /** Celdas resaltadas [fila, columna]. */
  highlight?: [number, number][];
  head?: string;
  hi?: string;
}) {
  const isHi = (r: number, c: number) => highlight.some(([hr, hc]) => hr === r && hc === c);
  return (
    <g fontSize={12.5}>
      {cols.map((c, j) => (
        <g key={`c${j}`}>
          <rect x={x + cw * (j + 1)} y={y} width={cw} height={ch} fill={head} stroke={P.muted} strokeWidth={1} />
          <text x={q(x + cw * (j + 1.5))} y={q(y + ch / 2 + 4.5)} textAnchor="middle" fill={P.ink}>
            {hsub(c)}
          </text>
        </g>
      ))}
      {rows.map((r, i) => (
        <g key={`r${i}`}>
          <rect x={x} y={y + ch * (i + 1)} width={cw} height={ch} fill={head} stroke={P.muted} strokeWidth={1} />
          <text x={q(x + cw / 2)} y={q(y + ch * (i + 1.5) + 4.5)} textAnchor="middle" fill={P.ink}>
            {hsub(r)}
          </text>
          {cols.map((_, j) => (
            <g key={`v${i}-${j}`}>
              <rect
                x={x + cw * (j + 1)}
                y={y + ch * (i + 1)}
                width={cw}
                height={ch}
                fill={isHi(i, j) ? hi : "#ffffff"}
                stroke={P.muted}
                strokeWidth={1}
                style={{ transition: "fill 300ms" }}
              />
              <text x={q(x + cw * (j + 1.5))} y={q(y + ch * (i + 1.5) + 4.5)} textAnchor="middle" fill={P.ink}>
                {hsub(cells[i]?.[j] ?? "")}
              </text>
            </g>
          ))}
        </g>
      ))}
    </g>
  );
}

/** Ancho de la columna de «min», «max» y «s.a.» en las fichas de modelo. */
const MODEL_LABEL_W = 40;

const RELATION = /[≤≥<>=∈]/;

/**
 * Cada restricción en su fila: «x ≤ 9 + M·δ₁;   x ≥ 10·δ₁» son dos filas. Solo se parte por los «;» fuera de
 * paréntesis y si todos los trozos llevan una relación; «x_i = 1 si se carga; 0 si no» o «(i = 1, 2;  j = 1, 2, 3)»
 * se quedan enteros.
 */
export function splitConstraints(text: string): string[] {
  const pieces: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]!;
    if (ch === "(" || ch === "{" || ch === "[") depth += 1;
    else if (ch === ")" || ch === "}" || ch === "]") depth = Math.max(0, depth - 1);
    else if (ch === ";" && depth === 0) {
      pieces.push(text.slice(start, i).trim());
      start = i + 1;
    }
  }
  pieces.push(text.slice(start).trim());
  return pieces.length > 1 && pieces.every((piece) => RELATION.test(piece)) ? pieces : [text];
}

/**
 * Ficha con un modelo. Con `model`: primero las variables (sin sangría); luego la línea que empieza por «min» o «max» y, debajo,
 * las restricciones, con «s.a.» (sujeto a) en la primera. Una restricción por línea; aparecen hasta `upTo`.
 */
export function ModelCard({
  x,
  y,
  w,
  lines,
  upTo = lines.length,
  title,
  model = false,
}: {
  x: number;
  y: number;
  w: number;
  /** `hidden`: la línea guarda su sitio pero aún no se ve (el objetivo de un modelo que se explica después). */
  lines: { text: string; color?: string; hidden?: boolean }[];
  upTo?: number;
  title?: string;
  /** Modelo completo: columna de «min»/«max» y «s.a.». Sin ella, las líneas van tal cual (fichas de trucos sueltos). */
  model?: boolean;
}) {
  const top = title ? 26 : 10;
  const firstObjective = model ? lines.findIndex((line) => /^(min|max)\s/.test(line.text)) : -1;
  // Las variables de antes del objetivo no se parten; las restricciones, una por fila. `upTo` cuenta líneas dadas.
  const rows = lines.flatMap((line, source) =>
    (model && source <= firstObjective ? [line.text] : splitConstraints(line.text)).map((text) => ({ text, color: line.color, hidden: line.hidden, source })),
  );
  const h = top + rows.length * 24 + 10;
  const objective = rows.findIndex((row) => row.source === firstObjective && firstObjective >= 0);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={12} fill={P.paper} stroke={P.muted} strokeWidth={1.2} />
      {title && (
        <text x={x + 14} y={y + 19} fontSize={12} fontWeight={700} fill={P.muted}>
          {hsub(title)}
        </text>
      )}
      {rows.map((line, k) => {
        // Como en el examen: «min»/«max» y «s.a.» en su columna; objetivo y restricciones empiezan a la misma altura.
        const sense = k === objective ? /^(min|max)\s+/.exec(line.text) : null;
        const label = sense ? sense[1] : k === objective + 1 && objective >= 0 ? "s.a." : "";
        const body = sense ? line.text.slice(sense[0].length) : line.text;
        const indent = objective >= 0 && k >= objective ? MODEL_LABEL_W : 0;
        const ly = y + top + 17 + k * 24;
        return (
          <g key={k} opacity={line.source < upTo && !line.hidden ? 1 : 0} style={{ transition: "opacity 400ms" }}>
            {label && (
              <text x={x + 14} y={ly} fontSize={14} fontWeight={600} fill={P.muted}>
                {label}
              </text>
            )}
            <QText source={body} x={x + 14 + indent} y={ly} fontSize={14} fill={line.color ?? P.ink}>
              {hsub(body)}
            </QText>
          </g>
        );
      })}
    </g>
  );
}
