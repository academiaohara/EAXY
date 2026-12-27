"use client";

/** Dibujo en diédrico por pasos y el punto que el alumno lleva a su sitio. Los datos se arman con `./diedrico-geo`. */
import { useRef, type ReactNode } from "react";
import { useNotebookState } from "../state";
import { CAL, q } from "../uni-calc/dibujo";
import type { El, Estilo, V } from "./diedrico-geo";

export * from "./diedrico-geo";

const ESTILOS: Record<Estilo, { color: string; w: number; dash?: string }> = {
  dato: { color: CAL.ink, w: 2.3 },
  fino: { color: CAL.ink, w: 1.2 },
  oculta: { color: CAL.ink, w: 1.6, dash: "6 4" },
  ref: { color: "#94a3b8", w: 0.9 },
  aux: { color: CAL.f, w: 1.5 },
  res: { color: CAL.ok, w: 3.4 },
  eje: { color: "#64748b", w: 1.2, dash: "12 3 2 3" },
  traza: { color: CAL.p, w: 2.6 },
};
const LETRA = { fontFamily: "var(--font-sans), sans-serif", paintOrder: "stroke", stroke: "#fff", strokeWidth: 3.5, strokeLinejoin: "round" } as const;
const primas = (t: string) => t.replace(/''/g, "″").replace(/'/g, "′");

export type Marco = { X: (u: number) => number; Y: (v: number) => number; s: number; inv: (x: number, y: number) => V };

function marco(els: readonly El[], caja: readonly V[], w: number, h: number): Marco {
  const pts: V[] = [...caja];
  for (const e of els) {
    if (e.k === "l" || e.k === "lt") pts.push(e.a, e.b);
    else if (e.k === "g") pts.push(...e.pts);
    else if (e.k === "p" || e.k === "t") pts.push(e.a);
    else pts.push(e.v);
  }
  const us = pts.map((p) => p[0]), vs = pts.map((p) => p[1]);
  const u0 = Math.min(...us), u1 = Math.max(...us), v0 = Math.min(...vs), v1 = Math.max(...vs);
  const s = Math.min((w - 70) / Math.max(1, u1 - u0), (h - 44) / Math.max(1, v1 - v0));
  const ox = w / 2 - (s * (u0 + u1)) / 2, oy = h / 2 + (s * (v0 + v1)) / 2;
  return { X: (u) => q(ox + s * u), Y: (v) => q(oy - s * v), s, inv: (x, y) => [(x - ox) / s, (oy - y) / s] };
}

function Elemento({ e, m, nuevo }: { e: El; m: Marco; nuevo: boolean }) {
  const P = (p: V) => `${m.X(p[0])},${m.Y(p[1])}`;
  const halo = (d: string, w: number) => nuevo && <path d={d} fill="none" stroke="#fde047" strokeWidth={w + 7} strokeLinecap="round" opacity={0.6} />;
  if (e.k === "l" || e.k === "g") {
    const st = ESTILOS[e.e];
    const pts = e.k === "l" ? [e.a, e.b] : e.pts;
    const d = `M${pts.map(P).join("L")}${e.k === "g" && e.cerrado ? "Z" : ""}`;
    const relleno = e.k === "g" ? e.relleno : undefined;
    return (
      <g>
        {e.e !== "ref" && halo(d, st.w)}
        <path d={d} fill={relleno ?? "none"} stroke={st.color} strokeWidth={st.w} strokeDasharray={st.dash} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    );
  }
  if (e.k === "p") {
    const color = e.color ?? CAL.ink;
    return (
      <g>
        {nuevo && <circle cx={m.X(e.a[0])} cy={m.Y(e.a[1])} r={8} fill="#fde047" opacity={0.8} />}
        <circle cx={m.X(e.a[0])} cy={m.Y(e.a[1])} r={3.2} fill={color} />
        {e.n && (
          <text x={m.X(e.a[0]) + e.dx} y={m.Y(e.a[1]) + e.dy} textAnchor={e.dx < 0 ? "end" : e.dx === 0 ? "middle" : "start"} fontSize={15} fontWeight={700} fill={color} style={LETRA}>
            {primas(e.n)}
          </text>
        )}
      </g>
    );
  }
  if (e.k === "t")
    return (
      <text x={m.X(e.a[0]) + e.dx} y={m.Y(e.a[1]) + e.dy} textAnchor={e.anchor} fontSize={e.size} fontWeight={700} fill={e.color ?? CAL.ink} style={LETRA}>
        {primas(e.t)}
      </text>
    );
  if (e.k === "lt") {
    const x1 = m.X(e.a[0]), y1 = m.Y(e.a[1]), x2 = m.X(e.b[0]), y2 = m.Y(e.b[1]);
    const L = Math.hypot(x2 - x1, y2 - y1) || 1, dx = (x2 - x1) / L, dy = (y2 - y1) / L;
    let nx = -dy, ny = dx;
    if (ny < 0) { nx = -nx; ny = -ny; } // hacia abajo
    const marca = (t: number) => `M${q(x1 + dx * t + nx * 4)},${q(y1 + dy * t + ny * 4)}l${q(dx * 14)},${q(dy * 14)}`;
    return (
      <g>
        {halo(`M${x1},${y1}L${x2},${y2}`, 1.6)}
        <path d={`M${x1},${y1}L${x2},${y2}`} stroke={CAL.ink} strokeWidth={1.6} />
        {!e.n && <path d={`${marca(2)}${marca(L - 16)}`} stroke={CAL.ink} strokeWidth={1.6} />}
        {e.n?.map((t, k) => (
          <text key={k} x={x1 + dx * 14 + nx * (k ? 13 : -13)} y={y1 + dy * 14 + ny * (k ? 13 : -13) + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={CAL.muted} style={LETRA}>{t}</text>
        ))}
      </g>
    );
  }
  const vx = m.X(e.v[0]), vy = m.Y(e.v[1]);
  const a1 = Math.atan2(m.Y(e.a[1]) - vy, m.X(e.a[0]) - vx), a2 = Math.atan2(m.Y(e.b[1]) - vy, m.X(e.b[0]) - vx);
  if (e.k === "rec") {
    const c = 10, A = [c * Math.cos(a1), c * Math.sin(a1)], B = [c * Math.cos(a2), c * Math.sin(a2)];
    return <path d={`M${q(vx + A[0]!)},${q(vy + A[1]!)}l${q(B[0]!)},${q(B[1]!)}l${q(-A[0]!)},${q(-A[1]!)}`} fill="none" stroke={CAL.bad} strokeWidth={1.6} />;
  }
  let giro = a2 - a1;
  while (giro > Math.PI) giro -= 2 * Math.PI;
  while (giro < -Math.PI) giro += 2 * Math.PI;
  const pts = Array.from({ length: 25 }, (_, k) => `${q(vx + e.r * Math.cos(a1 + (giro * k) / 24))},${q(vy + e.r * Math.sin(a1 + (giro * k) / 24))}`);
  const med = a1 + giro / 2;
  return (
    <g>
      <path d={`M${pts.join("L")}`} fill="none" stroke={CAL.bad} strokeWidth={1.8} />
      <text x={q(vx + (e.r + 16) * Math.cos(med))} y={q(vy + (e.r + 16) * Math.sin(med) + 5)} textAnchor={Math.cos(med) > 0.35 ? "start" : Math.cos(med) < -0.35 ? "end" : "middle"} fontSize={15} fontWeight={700} fill={CAL.bad} style={LETRA}>
        {e.t}
      </text>
    </g>
  );
}

/**
 * El dibujo. `beat` es el paso: sale cada elemento con `p` ≤ beat y lo recién añadido se marca en amarillo. El encuadre
 * se calcula con todos los pasos (más `caja`), así que no se mueve al avanzar.
 */
export function Diedrico({ els, beat = 99, label, caja = [], children, w = 480, h = 320 }: {
  els: readonly El[]; beat?: number; label: string; caja?: readonly V[]; children?: (m: Marco) => ReactNode; w?: number; h?: number;
}) {
  const m = marco(els, caja, w, h);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="nb-graph" role={children ? "group" : "img"} aria-label={label} data-notebook-interactive={children ? true : undefined}
      style={{ background: "#fff", borderRadius: 14, width: "100%", height: "auto", touchAction: children ? "none" : undefined }}>
      {els.map((e, k) => ((e.p ?? 0) <= beat && beat <= (e.q ?? 999) ? <Elemento key={k} e={e} m={m} nuevo={beat > 0 && beat < 99 && e.p === beat} /> : null))}
      {children?.(m)}
    </svg>
  );
}

/** El punto que se arrastra (ratón o flechas). */
export function Asa({ m, p, label, onMover, onTecla, ok }: { m: Marco; p: V; label: string; onMover: (p: V) => void; onTecla: (dx: number, dy: number) => void; ok?: boolean }) {
  const activo = useRef(false);
  const mover = (e: React.PointerEvent<SVGGElement>) => {
    const svg = e.currentTarget.ownerSVGElement;
    const t = svg?.getScreenCTM?.();
    if (!svg || !t) return;
    const punto = svg.createSVGPoint();
    punto.x = e.clientX;
    punto.y = e.clientY;
    const r = punto.matrixTransform(t.inverse());
    onMover(m.inv(r.x, r.y));
  };
  const color = ok ? CAL.ok : CAL.p;
  return (
    <g role="button" tabIndex={0} aria-label={label} style={{ cursor: "grab", outline: "none" }}
      onPointerDown={(e) => { activo.current = true; e.currentTarget.setPointerCapture?.(e.pointerId); }}
      onPointerMove={(e) => { if (activo.current) mover(e); }}
      onPointerUp={() => { activo.current = false; }}
      onKeyDown={(e) => {
        const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
        if (!d) return;
        e.preventDefault();
        e.stopPropagation();
        onTecla(d[0]!, d[1]!);
      }}>
      <circle cx={m.X(p[0])} cy={m.Y(p[1])} r={20} fill={color} opacity={0.18} />
      <circle cx={m.X(p[0])} cy={m.Y(p[1])} r={7.5} fill={color} stroke="#fff" strokeWidth={2} />
    </g>
  );
}

type Veredicto = { ok: boolean; message: string };
/** Estado de un reto de «lleva el punto a su sitio»: guardado, ajuste a la cuadrícula de `paso` mm y comprobación. */
export function useRetoPunto(id: string, o: { inicial: V; paso: number; check: (p: V) => Veredicto; ver?: (p: V) => V; leer?: (mm: V) => V }) {
  type S = { p: V; checked: boolean };
  const inicial: S = { p: o.inicial, checked: false };
  const [state, setState] = useNotebookState(id, inicial, (raw: unknown): S => {
    const s = (raw ?? {}) as Partial<S>;
    const vale = Array.isArray(s.p) && s.p.length === 2 && s.p.every((x) => Number.isFinite(x) && Math.abs(x) <= 400);
    return { p: vale ? s.p! : o.inicial, checked: s.checked === true };
  });
  const poner = (p: V) => setState({ p: [Math.round(p[0] / o.paso) * o.paso, Math.round(p[1] / o.paso) * o.paso], checked: false });
  const result = state.checked ? o.check(state.p) : null;
  return {
    p: state.p,
    result,
    onCheck: () => setState((s) => ({ ...s, checked: true })),
    onReset: () => setState(inicial),
    asa: (m: Marco, label: string) => (
      <Asa m={m} p={o.ver ? o.ver(state.p) : state.p} ok={result?.ok} label={`${label}: ${state.p[0]}; ${state.p[1]}`}
        onMover={(mm) => poner(o.leer ? o.leer(mm) : mm)} onTecla={(dx, dy) => poner([state.p[0] + dx * o.paso, state.p[1] + dy * o.paso])} />
    ),
  };
}
