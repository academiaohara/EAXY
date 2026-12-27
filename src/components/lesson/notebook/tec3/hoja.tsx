"use client";

import type { ReactNode } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Reveal } from "../notebook";
import { PageHeading } from "../primitives";
import { TPAL, TecDefs, q, useTecId } from "../tec1/dibujo-tec";
import { Press } from "./piezas";

/** Plantillas de hoja de Tecnología 3.º ESO: explicación por pasos, reto y lienzo del dibujo. */

/** Hoja de explicación: cada elemento de `steps` aparece con su paso, junto al cambio del dibujo. */
export function TheorySheet({ eyebrow, title, beat, steps, children }: { eyebrow: string; title: string; beat: number; steps: ReactNode[]; children: ReactNode }) {
  return (
    <>
      <PageHeading eyebrow={eyebrow}>{title}</PageHeading>
      <div className="nb-columns">
        <div>
          {steps.map((s, k) => (
            <Reveal key={k} at={k} beat={beat}>
              <div style={{ marginBottom: "0.55em" }}>{s}</div>
            </Reveal>
          ))}
        </div>
        <div>{children}</div>
      </div>
    </>
  );
}

/** Hoja de reto: qué hay que conseguir, cómo se maneja el dibujo y el botón que lo prueba. */
export function ChallengeSheet({
  eyebrow,
  title,
  lead,
  hint,
  action,
  onCheck,
  result,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: ReactNode;
  hint: ReactNode;
  action: string;
  onCheck: () => void;
  result: { ok: boolean; message: string } | null;
  children: ReactNode;
}) {
  return (
    <>
      <PageHeading eyebrow={`Construye y comprueba; ${eyebrow}`}>{title}</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">{lead}</p>
          <p className="nb-caption">{hint}</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton label={action} onClick={onCheck} />
          </div>
          <Feedback result={result} />
        </div>
        <div>{children}</div>
      </div>
    </>
  );
}

/** Lienzo de 480 × 320 con las definiciones de materiales; `children` recibe el prefijo de los degradados. */
export function Lienzo({ label, children }: { label: string; children: (id: string) => ReactNode }) {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={label}>
      <TecDefs id={id} />
      {children(id)}
    </svg>
  );
}

/** Texto del dibujo con los tamaños y colores habituales. */
export function T({ x, y, children, size = 11, color = TPAL.ink, bold = false, anchor = "middle" }: { x: number; y: number; children: string; size?: number; color?: string; bold?: boolean; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={q(x)} y={q(y)} textAnchor={anchor} fontSize={size} fontWeight={bold ? 700 : 500} fill={color} pointerEvents="none">
      {children}
    </text>
  );
}

/** Ficha pequeña de una fila de opciones (calibres, marchas, temperaturas). */
export function Chip({ x, y, w, h = 24, text, label, active, onPress }: { x: number; y: number; w: number; h?: number; text: string; label: string; active: boolean; onPress: () => void }) {
  return (
    <Press label={label} onPress={onPress} pressed={active}>
      <rect x={q(x)} y={q(y)} width={q(w)} height={h} rx={6} fill={active ? TPAL.accentSoft : "#ffffff"} stroke={active ? TPAL.accent : TPAL.panelBorder} strokeWidth={active ? 1.6 : 1.1} />
      <T x={x + w / 2} y={y + h / 2 + 4} size={10.5} bold color={active ? TPAL.accent : TPAL.ink}>
        {text}
      </T>
    </Press>
  );
}

/** Lee un índice guardado: entero entre 0 y `len − 1`, o el valor de partida. */
export const index = (v: unknown, len: number, fallback: number) => (typeof v === "number" && Number.isInteger(v) && v >= 0 && v < len ? v : fallback);

/** Flecha de giro: arco de `from` a `to` grados (0° a la derecha, positivo en sentido horario) con su punta. */
export function Turn({ cx, cy, r, from, to, color = TPAL.accent, width = 2 }: { cx: number; cy: number; r: number; from: number; to: number; color?: string; width?: number }) {
  const at = (deg: number, rr = r) => [q(cx + rr * Math.cos((deg * Math.PI) / 180)), q(cy + rr * Math.sin((deg * Math.PI) / 180))];
  const dir = Math.sign(to - from);
  const back = to - dir * Math.min(24, 620 / r);
  const [x1, y1] = at(from);
  const [x2, y2] = at(back);
  const tip = at(to);
  const a = at(back, r - 4.5);
  const b = at(back, r + 4.5);
  return (
    <g pointerEvents="none">
      <path d={`M${x1},${y1} A${r},${r} 0 ${Math.abs(back - from) > 180 ? 1 : 0} ${dir > 0 ? 1 : 0} ${x2},${y2}`} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" />
      <path d={`M${tip} L${a} L${b} Z`} fill={color} />
    </g>
  );
}
