"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
  type PointerEvent,
  type KeyboardEvent,
} from "react";
import { MathRenderer } from "@/components/lesson/MathRenderer";
import { useSprite } from "@/components/lesson/anim/sprite";
import { useNotebookState } from "./state";
import { useSheetSteps } from "./notebook";
import { useNotebookCourse } from "./course";
import { HandMath } from "./ejercicios/hand-math";
import { hasEquationRelation, splitFormula } from "./formula-split";
import "./ejercicios/ejercicios.css";

export const INK = {
  blue: "#264e82",
  purple: "#71508c",
  green: "#27735b",
  red: "#b34e49",
  amber: "#ad7930",
  muted: "#67788a",
};

export function Formula({ tex }: { tex: string }) {
  // Varias fórmulas en una línea (`a = b,\quad c = d`) van separadas con «;» y, si no caben, saltan de línea: nunca
  // queda una fórmula cortada con desplazamiento lateral, que parece incompleta.
  const parts = splitFormula(tex);
  // En University las fórmulas van con la misma letra a mano que la pizarra de los problemas.
  const hand = useNotebookCourse()?.handFormulas;
  // A mano (University), varias relaciones seguidas son restricciones o ecuaciones: cada una en su fila, sin el «;».
  const rows = hand && parts.length > 1 && parts.every((part) => hasEquationRelation(part));
  return (
    <div
      className={hand ? "nb-formula nb-formula-hand" : "nb-formula"}
      data-parts={parts.length > 1 || undefined}
      data-rows={rows || undefined}
    >
      {parts.map((part, index) =>
        hand ? (
          <HandMath key={index} tex={rows ? part.replace(/;\s*$/, "") : part} />
        ) : (
          <MathRenderer key={index} text={part} display className="nb-math" />
        ),
      )}
    </div>
  );
}

/** Relaciones por las que se alinean las filas de un modelo lineal. */
const MODEL_RELATIONS = /^\\(?:le|leq|ge|geq|in|notin)(?![a-zA-Z])|^[=<>]/;

/** Parte una restricción por su primera relación del nivel de arriba: `\sum_j x_{ij} \le a_i` → izquierda, ≤, derecha. */
export function splitModelRow(tex: string): [string, string, string] {
  let depth = 0;
  for (let i = 0; i < tex.length; i++) {
    const ch = tex[i]!;
    if (ch === "{") depth += 1;
    else if (ch === "}") depth -= 1;
    else if (depth === 0) {
      const rel = MODEL_RELATIONS.exec(tex.slice(i))?.[0];
      if (rel) return [tex.slice(0, i).trim(), rel, tex.slice(i + rel.length).trim()];
      if (ch === "\\") i += /^[a-zA-Z]+/.exec(tex.slice(i + 1))?.[0].length ?? 1;
    }
  }
  return [tex.trim(), "", ""];
}

function hasTopLevelComma(tex: string): boolean {
  let depth = 0;
  for (let i = 0; i < tex.length; i++) {
    const ch = tex[i]!;
    if (ch === "\\") i += 1;
    else if (ch === "{") depth += 1;
    else if (ch === "}") depth -= 1;
    else if (ch === "," && depth === 0) return true;
  }
  return false;
}

export type ModelRow = {
  /** La restricción entera, con una relación (≤, ≥, =, ∈): por ella se alinean las filas. */
  tex: string;
  /** Índices para los que vale: `"i"` escribe «∀ i»; `"i, j"`, «∀ i, j». */
  forall?: string;
  /** Qué limita, a la derecha y entre paréntesis: «horas de horno». */
  note?: string;
};

/** TeX de un modelo lineal: `min z = …`, `s.a.` y las restricciones en columna, alineadas por el signo. */
export function linearModelTex({
  sense,
  objective,
  constraints,
}: {
  sense: "min" | "max";
  objective: string | string[];
  constraints: ModelRow[];
}): string {
  // Columnas de `alignedat` (derecha, izquierda…, sin hueco entre ellas): rótulo | lado izquierdo | signo y lado
  // derecho | índices. El rótulo va a la izquierda en una caja del ancho de «s.a.».
  const label = (text: string) => String.raw`\mathrlap{${text}}\phantom{\text{s.a.}}\quad`;
  const row = (head: string, r: ModelRow) => {
    const [lhs, rel, rhs] = splitModelRow(r.tex);
    const forall = (r.forall ? String.raw`\quad\forall\, ${r.forall}` : "") + (r.note ? String.raw`\quad\text{(${r.note})}` : "");
    // Signo de una lista de variables (`W_t, I_t, H_t \ge 0`): empieza a la izquierda y no ensancha la columna del
    // lado izquierdo, que empujaría todas las demás filas.
    if (hasTopLevelComma(lhs)) return String.raw`${head} & \mathrlap{${r.tex}} &&&& ${forall}`;
    return `${head} && ${lhs} & {}${rel} ${rhs} && ${forall}`;
  };
  // Un objetivo largo va en varios renglones: el segundo empieza bajo el primero, tras el «=».
  const [first, ...rest] = Array.isArray(objective) ? objective : [objective];
  const rows = [
    `${label("\\" + sense)} && z & {}= ${first} &&`,
    ...rest.map((more) => String.raw`${label("")} && & {}\mathrel{\phantom{=}} ${more} &&`),
    ...constraints.map((c, k) => row(label(k === 0 ? String.raw`\text{s.a.}` : ""), c)),
  ];
  return String.raw`\begin{alignedat}{3}` + rows.join(String.raw` \\[0.3em] `) + String.raw`\end{alignedat}`;
}

/**
 * Modelo lineal completo, como se escribe en el examen: objetivo arriba, «s.a.» (sujeto a) en la primera restricción
 * y todas en columna con el signo alineado; a la derecha, para qué índices vale cada una. La última fila suele ser el
 * signo y tipo de las variables (`x_{ij} \ge 0`, `y_j \in \{0, 1\}`).
 */
export function LinearModel(props: { sense: "min" | "max"; objective: string | string[]; constraints: ModelRow[] }) {
  const tex = linearModelTex(props);
  const hand = useNotebookCourse()?.handFormulas;
  return (
    <div className={hand ? "nb-formula nb-formula-hand nb-model" : "nb-formula nb-model"}>
      {hand ? <HandMath tex={tex} /> : <MathRenderer text={tex} display className="nb-math" />}
    </div>
  );
}

/**
 * Ecuación dentro de una frase: `<p>Reducimos el secundario: <M tex="U'_2 = r_t\cdot U_2" />.</p>`. Así los
 * subíndices, primas y fracciones salen bien colocados y legibles, en vez de mezclar «₂» Unicode con `<sub>`. Siempre
 * con la letra de fórmulas de KaTeX (no la manuscrita), también en University.
 */
export function M({ tex }: { tex: string }) {
  return <MathRenderer text={`$${tex}$`} className="nb-m" />;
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
  // En una hoja sin pasos propios, el desarrollo avanza con el reproductor de la hoja.
  const sheet = useSheetSteps();
  const register = sheet?.register;
  useEffect(() => {
    register?.(steps.length);
  }, [register, steps.length]);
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
  const current = Math.min(sheet ? sheet.beat : state.step, steps.length - 1);
  // Si el desarrollo no cabe en la hoja, el paso nuevo se desplaza a la vista.
  const currentRef = useRef<HTMLLIElement>(null);
  useEffect(() => {
    if (current > 0) currentRef.current?.scrollIntoView?.({ block: "nearest", behavior: "smooth" });
  }, [current]);
  return (
    <section
      className="nb-worked"
      aria-label="Desarrollo paso a paso"
      data-notebook-interactive="true"
    >
      <ol>
        {steps.slice(0, current + 1).map((step, index) => (
          <li
            key={index}
            ref={index === current ? currentRef : undefined}
            aria-current={index === current ? "step" : undefined}
          >
            <p className="nb-worked-say">
              <span className="nb-worked-n">Paso {index + 1}.</span> {step.reason}
            </p>
            <Formula tex={step.tex} />
          </li>
        ))}
      </ol>
      {!sheet && (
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
      )}
    </section>
  );
}

/** Números de los ejes como en un libro: coma decimal y signo menos tipográfico. */
const axisNumber = (v: number) =>
  v
    .toLocaleString("es-ES", { maximumFractionDigits: 4, useGrouping: false })
    .replace("-", "−");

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
  equalScale = false,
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
  equalScale?: boolean;
  children: (plot: Plot) => ReactNode;
}) {
  const clip = useId().replace(/:/g, "");
  const width = 408;
  const height = 254;
  const unit = Math.min(width / (xMax - xMin), height / (yMax - yMin));
  const padX = equalScale ? (width - unit * (xMax - xMin)) / 2 : 0;
  const padY = equalScale ? (height - unit * (yMax - yMin)) / 2 : 0;
  const left = 48 + padX,
    right = 456 - padX,
    top = 26 + padY,
    bottom = 280 - padY;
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
            data-label-weight="0.1"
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
            data-label-weight="0.1"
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
  hitArea,
  color = INK.purple,
  step = 1,
}: {
  x: number;
  y: number;
  label: string;
  onMove: (x: number, y: number) => void;
  /** Amplía el agarre al objeto que se desplaza junto con el punto. */
  hitArea?: { x: number; y: number; width: number; height: number };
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
      {hitArea && <rect {...hitArea} fill="transparent" />}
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
