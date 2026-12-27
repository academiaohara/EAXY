"use client";

import { DraggablePoint } from "../primitives";
import { CAL, q } from "../uni-calc/dibujo";
import { T } from "../uni-myt/dibujo";

/**
 * Capas concéntricas (esferas o cilindros vistos en corte) para Ondas y Electromagnetismo: conductores huecos,
 * la carga de cada cara, hilos, tierra, pilas y una superficie de Gauss que se arrastra.
 * Los radios van en unidades del problema; `escala` son los píxeles por unidad. Ángulos en grados, antihorarios.
 */

/** Colores fijos de la asignatura. */
export const OYE = {
  E: "#c2410c",
  B: "#047857",
  F: "#7c3aed",
  I: "#0e7490",
  mas: "#dc2626",
  menos: "#1d4ed8",
  metal: "#cbd5e1",
  metalBorde: "#475569",
  aislante: "#fde68a",
  dielectrico: "#bbf7d0",
} as const;

export type Pt = readonly [number, number];

export const polar = (cx: number, cy: number, r: number, ang: number): Pt => {
  const a = (ang * Math.PI) / 180;
  return [q(cx + r * Math.cos(a)), q(cy - r * Math.sin(a))];
};

/** Superficie cargada de radio `r` con carga total `q`. Las cuentas van con k = 1. */
export type Superficie = { r: number; q: number };

/** Carga encerrada por una superficie de radio `r`. */
export const encerrada = (s: readonly Superficie[], r: number) => s.reduce((t, c) => (c.r < r ? t + c.q : t), 0);
/** Campo radial E/k a distancia `r` (esferas). */
export const campoEsferas = (s: readonly Superficie[], r: number) => encerrada(s, r) / (r * r);
/** Potencial V/k a distancia `r` (esferas), con V = 0 en el infinito. */
export const potencialEsferas = (s: readonly Superficie[], r: number) => s.reduce((t, c) => t + c.q / Math.max(r, c.r), 0);

/** Símbolo de carga: círculo con + o −. */
export function Signo({ x, y, signo, r = 6.5 }: { x: number; y: number; signo: 1 | -1; r?: number }) {
  const color = signo > 0 ? OYE.mas : OYE.menos;
  return (
    <g>
      <circle cx={q(x)} cy={q(y)} r={r} fill="#fff" stroke={color} strokeWidth={1.4} />
      <path d={`M ${q(x - r * 0.55)} ${q(y)} h ${q(r * 1.1)}${signo > 0 ? ` M ${q(x)} ${q(y - r * 0.55)} v ${q(r * 1.1)}` : ""}`} stroke={color} strokeWidth={1.7} fill="none" />
    </g>
  );
}

/** Rótulo con fondo blanco, para que se lea sobre las capas. */
export function Pastilla({ x, y, texto, color = CAL.ink, size = 16 }: { x: number; y: number; texto: string; color?: string; size?: number }) {
  const w = texto.length * size * 0.52 + 12;
  return (
    <g>
      <rect x={q(x - w / 2)} y={q(y - size * 0.72)} width={q(w)} height={q(size * 1.42)} rx={6} fill="#fff" fillOpacity={0.94} stroke={color} strokeWidth={1.1} />
      <T x={x} y={y + size * 0.34} size={size} color={color} bold>{texto}</T>
    </g>
  );
}

/** Toma de tierra bajo el punto (x, y). */
export function Tierra({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={CAL.ink} strokeWidth={2} strokeLinecap="round">
      <line x1={q(x)} y1={q(y)} x2={q(x)} y2={q(y + 10)} />
      <line x1={q(x - 12)} y1={q(y + 10)} x2={q(x + 12)} y2={q(y + 10)} />
      <line x1={q(x - 8)} y1={q(y + 15)} x2={q(x + 8)} y2={q(y + 15)} />
      <line x1={q(x - 4)} y1={q(y + 20)} x2={q(x + 4)} y2={q(y + 20)} />
    </g>
  );
}

/** Capa: corona entre los radios `de` (0 = maciza) y `a`. */
export type Capa = { de?: number; a: number; tipo: "conductor" | "aislante" | "dielectrico" };
/** Carga de la cara de radio `r`; `lado` dice hacia dónde se dibujan los signos (dentro del metal). */
export type CargaCara = { r: number; signo: 1 | -1 | 0; lado?: "dentro" | "fuera"; n?: number; texto?: string; ang?: number };
/** Hilo que sale de la cara de radio `r` en el ángulo `ang` hasta tierra, o hasta una pila y tierra. */
export type Conexion = { r: number; ang: number; tipo: "tierra" | "pila"; texto?: string; positivo?: boolean; hasta?: number };

export type CapasProps = {
  cx: number;
  cy: number;
  escala: number;
  capas: readonly Capa[];
  cargas?: readonly CargaCara[];
  /** Cotas de radio desde el centro. */
  radios?: readonly { r: number; texto: string; ang: number }[];
  conexiones?: readonly Conexion[];
  /** Hilo recto entre dos caras. */
  hilos?: readonly { de: number; a: number; ang: number }[];
  /** Flechas radiales del campo en el radio `r`: sentido 1 hacia fuera, −1 hacia dentro. */
  flechas?: readonly { r: number; sentido: 1 | -1; n?: number; largo?: number }[];
  /** Superficie de Gauss. Con `onChange` se arrastra. */
  gauss?: { r: number; texto?: string; ang?: number; onChange?: (r: number) => void; min?: number; max?: number; paso?: number };
  /** Carga puntual en el centro. */
  centro?: 1 | -1;
};

export function Capas({ cx, cy, escala, capas, cargas = [], radios = [], conexiones = [], hilos = [], flechas = [], gauss, centro }: CapasProps) {
  const R = Math.max(...capas.map((c) => c.a)) * escala;
  const relleno = { conductor: OYE.metal, aislante: OYE.aislante, dielectrico: OYE.dielectrico };
  const ordenadas = [...capas].sort((u, v) => v.a - u.a);
  const circulo = (r: number) => `M ${q(cx + r)} ${q(cy)} a ${q(r)} ${q(r)} 0 1 0 ${q(-2 * r)} 0 a ${q(r)} ${q(r)} 0 1 0 ${q(2 * r)} 0 Z`;
  return (
    <g>
      {ordenadas.map((c) => (
        <path key={c.a} d={circulo(c.a * escala) + (c.de ? ` ${circulo(c.de * escala)}` : "")} fillRule="evenodd" fill={relleno[c.tipo]} stroke={OYE.metalBorde} strokeWidth={1.8} />
      ))}
      <circle cx={cx} cy={cy} r={2.5} fill={CAL.ink} />
      {centro && <Signo x={cx} y={cy} signo={centro} r={10} />}
      {radios.map((c) => {
        const [x, y] = polar(cx, cy, c.r * escala, c.ang);
        const [tx, ty] = polar(cx, cy, c.r * escala * 0.55, c.ang);
        return (
          <g key={c.texto}>
            <line x1={cx} y1={cy} x2={x} y2={y} stroke={CAL.ink} strokeWidth={1.3} />
            <circle cx={x} cy={y} r={2.6} fill={CAL.ink} />
            <Pastilla x={tx} y={ty} texto={c.texto} size={14} />
          </g>
        );
      })}
      {hilos.map((h) => {
        const a = polar(cx, cy, h.de * escala, h.ang);
        const b = polar(cx, cy, h.a * escala, h.ang);
        return (
          <g key={`${h.de}-${h.a}`}>
            <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={CAL.p} strokeWidth={3} />
            <circle cx={a[0]} cy={a[1]} r={3.5} fill={CAL.p} />
            <circle cx={b[0]} cy={b[1]} r={3.5} fill={CAL.p} />
          </g>
        );
      })}
      {flechas.map((f) =>
        Array.from({ length: f.n ?? 8 }, (_, i) => {
          const ang = (360 / (f.n ?? 8)) * i + 22.5;
          const largo = f.largo ?? 20;
          const a = polar(cx, cy, f.r * escala - (f.sentido * largo) / 2, ang);
          const b = polar(cx, cy, f.r * escala + (f.sentido * largo) / 2, ang);
          const giro = q(f.sentido > 0 ? -ang : 180 - ang);
          return (
            <g key={`${f.r}-${i}`}>
              <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={OYE.E} strokeWidth={2.4} />
              <path d="M 4 0 L -5 -5 L -5 5 Z" fill={OYE.E} transform={`translate(${b[0]} ${b[1]}) rotate(${giro})`} />
            </g>
          );
        }),
      )}
      {cargas.map((c) => {
        if (c.signo === 0) return null;
        const rpx = c.r * escala + (c.lado === "fuera" ? 8 : -8);
        const n = c.n ?? Math.max(4, Math.min(12, Math.round(rpx / 9)));
        return (
          <g key={`${c.r}-${c.lado ?? "dentro"}`}>
            {Array.from({ length: n }, (_, i) => {
              const [x, y] = polar(cx, cy, rpx, (360 / n) * i + 180 / n);
              return <Signo key={i} x={x} y={y} signo={c.signo as 1 | -1} r={5.5} />;
            })}
          </g>
        );
      })}
      {conexiones.map((c) => {
        const a = polar(cx, cy, c.r * escala, c.ang);
        const b = polar(cx, cy, c.hasta ?? R + 20, c.ang);
        const [x, y] = b;
        return (
          <g key={`${c.r}-${c.ang}`}>
            <line x1={a[0]} y1={a[1]} x2={x} y2={y} stroke={CAL.ink} strokeWidth={2} />
            <circle cx={a[0]} cy={a[1]} r={3.5} fill={CAL.ink} />
            {c.tipo === "tierra" ? (
              <Tierra x={x} y={y} />
            ) : (
              <g stroke={CAL.ink} strokeLinecap="round">
                <line x1={x} y1={y} x2={x} y2={y + 14} strokeWidth={2} />
                <line x1={x - (c.positivo === false ? 7 : 14)} y1={y + 14} x2={x + (c.positivo === false ? 7 : 14)} y2={y + 14} strokeWidth={c.positivo === false ? 5 : 2.2} />
                <line x1={x - (c.positivo === false ? 14 : 7)} y1={y + 22} x2={x + (c.positivo === false ? 14 : 7)} y2={y + 22} strokeWidth={c.positivo === false ? 2.2 : 5} />
                <line x1={x} y1={y + 22} x2={x} y2={y + 32} strokeWidth={2} />
                <Tierra x={x} y={y + 30} />
              </g>
            )}
            {c.texto && <T x={x + (x < cx ? -18 : 18)} y={y + 22} size={16} anchor={x < cx ? "end" : "start"} bold>{c.texto}</T>}
          </g>
        );
      })}
      {cargas.map((c) => {
        if (!c.texto) return null;
        const [x, y] = polar(cx, cy, c.r * escala + (c.lado === "fuera" ? 8 : -8), c.ang ?? 90);
        return <Pastilla key={`t-${c.r}-${c.lado ?? "dentro"}`} x={x} y={y} texto={c.texto} color={c.signo > 0 ? OYE.mas : c.signo < 0 ? OYE.menos : CAL.muted} size={15} />;
      })}
      {gauss && (() => {
        const ang = gauss.ang ?? -35;
        const [x, y] = polar(cx, cy, gauss.r * escala, ang);
        const { onChange, min = 0.25, max = R / escala + 1, paso = 0.25 } = gauss;
        return (
          <g>
            <circle cx={cx} cy={cy} r={q(gauss.r * escala)} fill="none" stroke={CAL.p} strokeWidth={2.4} strokeDasharray="7 5" />
            {gauss.texto && <Pastilla x={x + 40} y={y + 6} texto={gauss.texto} color={CAL.p} size={15} />}
            {onChange && (
              <DraggablePoint
                x={x}
                y={y}
                label={`Superficie de Gauss: radio ${String(gauss.r).replace(".", ",")}`}
                step={paso * escala}
                onMove={(mx, my) => {
                  const r = Math.round(Math.hypot(mx - cx, my - cy) / escala / paso) * paso;
                  onChange(Math.min(max, Math.max(min, r)));
                }}
              />
            )}
          </g>
        );
      })()}
    </g>
  );
}
