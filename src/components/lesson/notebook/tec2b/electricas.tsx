"use client";

import type { ReactNode } from "react";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { T } from "../tec3/hoja";

/** Piezas comunes de Tecnología Industrial II · 07 Magnetismo y electricidad. Motores eléctricos. */

export const NORTE = "#dc2626";
export const SUR = "#2563eb";
/** Color de cada una de las tres fases. */
export const FASES = ["#b45309", "#1d5bbf", "#167a3f"] as const;
const rad = (deg: number) => (deg * Math.PI) / 180;

/** Imán recto centrado en (x, y). Con `deg` 0, el norte queda a la derecha. */
export function Iman({ x, y, w = 130, h = 40, deg = 0 }: { x: number; y: number; w?: number; h?: number; deg?: number }) {
  return (
    <g pointerEvents="none" transform={`translate(${q(x)} ${q(y)}) rotate(${deg})`}>
      <rect x={-w / 2} y={-h / 2} width={w / 2} height={h} fill={SUR} />
      <rect x={0} y={-h / 2} width={w / 2} height={h} fill={NORTE} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={3} fill="none" stroke={TPAL.ink} strokeWidth={2.4} />
      {[-1, 1].map((s) => (
        <text key={s} transform={`translate(${q((s * w) / 4)} 0) rotate(${-deg})`} y={h * 0.2} textAnchor="middle" fontSize={h * 0.6} fontWeight={700} fill="#ffffff">
          {s > 0 ? "N" : "S"}
        </text>
      ))}
    </g>
  );
}

/** Brújula: la mitad roja de la aguja señala a `deg` grados desde arriba, en el sentido del reloj. */
export function Brujula({ x, y, r = 30, deg, stroke = TPAL.steelStroke }: { x: number; y: number; r?: number; deg: number; stroke?: string }) {
  const l = r * 0.8;
  const a = r * 0.24;
  return (
    <g pointerEvents="none">
      <circle cx={q(x)} cy={q(y)} r={r} fill="#ffffff" stroke={stroke} strokeWidth={3} />
      <g transform={`translate(${q(x)} ${q(y)}) rotate(${deg})`} strokeLinejoin="round">
        <path d={`M${-a},0 L0,${-l} L${a},0 Z`} fill={NORTE} stroke={NORTE} strokeWidth={1} />
        <path d={`M${-a},0 L0,${l} L${a},0 Z`} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1} />
        <circle r={r * 0.09} fill={TPAL.ink} />
      </g>
    </g>
  );
}

/** Conductor cortado: punto si la corriente sale del papel, aspa si entra y vacío si no pasa. */
export function Punta({ x, y, r = 15, cur, color = TPAL.copperDark }: { x: number; y: number; r?: number; cur: -1 | 0 | 1; color?: string }) {
  const d = r * 0.56;
  return (
    <g pointerEvents="none">
      <circle cx={q(x)} cy={q(y)} r={r} fill={cur ? TPAL.copperLight : "#ffffff"} stroke={color} strokeWidth={q(Math.max(1.6, r * 0.17))} />
      {cur > 0 && <circle cx={q(x)} cy={q(y)} r={r * 0.3} fill={color} />}
      {cur < 0 && <path d={`M${q(x - d)},${q(y - d)} L${q(x + d)},${q(y + d)} M${q(x + d)},${q(y - d)} L${q(x - d)},${q(y + d)}`} stroke={color} strokeWidth={q(Math.max(1.6, r * 0.18))} strokeLinecap="round" />}
    </g>
  );
}

/** Campo perpendicular al papel: aspas si entra, puntos si sale. */
export function CampoZ({ x, y, w, h, gap = 34, out = false, color = TPAL.steelDark }: { x: number; y: number; w: number; h: number; gap?: number; out?: boolean; color?: string }) {
  const nx = Math.floor(w / gap);
  const ny = Math.floor(h / gap);
  return (
    <g pointerEvents="none">
      {Array.from({ length: nx * ny }, (_, k) => {
        const cx = q(x + (w * ((k % nx) + 0.5)) / nx);
        const cy = q(y + (h * (Math.floor(k / nx) + 0.5)) / ny);
        return out ? <circle key={k} cx={cx} cy={cy} r={2.6} fill={color} /> : <path key={k} d={`M${cx - 4},${cy - 4} l8,8 m0,-8 l-8,8`} stroke={color} strokeWidth={1.8} strokeLinecap="round" />;
      })}
    </g>
  );
}

/** Dos polos enfrentados, norte a la izquierda y sur a la derecha, con el hueco redondo en (x, y). */
export function Polos({ x, y, r, w = 60, h, size = 26 }: { x: number; y: number; r: number; w?: number; h: number; size?: number }) {
  const dx = Math.sqrt(Math.max(0, r * r - (h * h) / 4));
  return (
    <g pointerEvents="none" strokeLinejoin="round">
      {[-1, 1].map((s) => (
        <g key={s}>
          <path d={`M${q(x + s * dx)},${q(y - h / 2)} H${q(x + s * (r + w))} V${q(y + h / 2)} H${q(x + s * dx)} A${r},${r} 0 0 ${s < 0 ? 1 : 0} ${q(x + s * dx)},${q(y - h / 2)} Z`} fill={s < 0 ? NORTE : SUR} stroke={TPAL.ink} strokeWidth={2.2} />
          <T x={x + s * (r + w / 2)} y={y + size * 0.35} size={size} bold color="#ffffff">
            {s < 0 ? "N" : "S"}
          </T>
        </g>
      ))}
    </g>
  );
}

/** Espira vista de perfil. El lado A está a `deg` grados (0 a la izquierda, 90 arriba); `cur` es la corriente en A. */
export function Espira({ x, y, r, deg, cur, size = 14, force = 0, arrow = TPAL.ok }: { x: number; y: number; r: number; deg: number; cur: -1 | 0 | 1; size?: number; force?: number; arrow?: string }) {
  const [ax, ay] = [-Math.cos(rad(deg)) * r, -Math.sin(rad(deg)) * r];
  const other = (cur === 0 ? 0 : -cur) as -1 | 0 | 1;
  return (
    <g>
      <path d={`M${q(x + ax)},${q(y + ay)} L${q(x - ax)},${q(y - ay)}`} stroke={TPAL.copperMid} strokeWidth={size * 0.45} pointerEvents="none" />
      <circle cx={q(x)} cy={q(y)} r={size * 0.36} fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={1.6} pointerEvents="none" />
      {force > 0 && cur !== 0 && (
        <>
          <ForceArrow x1={x + ax} y1={y + ay - cur * size} x2={x + ax} y2={y + ay - cur * (size + force)} color={arrow} width={size * 0.36} />
          <ForceArrow x1={x - ax} y1={y - ay + cur * size} x2={x - ax} y2={y - ay + cur * (size + force)} color={arrow} width={size * 0.36} />
        </>
      )}
      <Punta x={x + ax} y={y + ay} r={size} cur={cur} color={TPAL.accent} />
      <Punta x={x - ax} y={y - ay} r={size} cur={other} />
    </g>
  );
}

type Dipolo = { x: number; y: number; len?: number; deg?: number; color?: string; k?: number };
const girar = ({ x, y, deg = 0 }: Dipolo) => `translate(${q(x)} ${q(y)}) rotate(${deg})`;

/** Bobina de un esquema, con sus dos hilos hasta completar `len`. */
export function Devanado(p: Dipolo) {
  const { len = 90, color = TPAL.copperMid, k = 1 } = p;
  const r = q(8 * k);
  return (
    <path
      transform={girar(p)}
      d={`M${-len / 2},0 H${-4 * r} ${Array.from({ length: 4 }, () => `a${r},${r} 0 0 1 ${2 * r},0`).join(" ")} H${len / 2}`}
      fill="none"
      stroke={color}
      strokeWidth={3.4}
      strokeLinejoin="round"
      strokeLinecap="round"
      pointerEvents="none"
    />
  );
}

/** Resistencia de un esquema, con sus dos hilos. */
export function Resis(p: Dipolo) {
  const { len = 90, color = TPAL.ink, k = 1 } = p;
  return (
    <g transform={girar(p)} pointerEvents="none">
      <path d={`M${-len / 2},0 H${len / 2}`} stroke={color} strokeWidth={3} strokeLinecap="round" />
      <rect x={-24 * k} y={-9 * k} width={48 * k} height={18 * k} rx={2} fill="#ffffff" stroke={color} strokeWidth={3} />
    </g>
  );
}

/** Condensador de un esquema, con sus dos hilos. */
export function Conden(p: Dipolo) {
  const { len = 90, color = TPAL.accent, k = 1 } = p;
  return (
    <path transform={girar(p)} d={`M${-len / 2},0 H${-6 * k} M${-6 * k},${-17 * k} V${17 * k} M${6 * k},${-17 * k} V${17 * k} M${6 * k},0 H${len / 2}`} stroke={color} strokeWidth={3.6} strokeLinecap="round" pointerEvents="none" />
  );
}

/** Inducido de un motor de continua: círculo con sus dos escobillas, arriba y abajo o a los lados. */
export function Inducido({ x, y, r = 26, v = true, text = "M", bad = false }: { x: number; y: number; r?: number; v?: boolean; text?: string; bad?: boolean }) {
  const c = bad ? TPAL.warn : TPAL.ink;
  return (
    <g pointerEvents="none">
      {[-1, 1].map((s) => (
        <rect key={s} x={q(v ? x - 8 : x + s * (r + 3) - 5)} y={q(v ? y + s * (r + 3) - 5 : y - 8)} width={v ? 16 : 10} height={v ? 10 : 16} fill={TPAL.steelStroke} />
      ))}
      <circle cx={x} cy={y} r={r} fill={bad ? TPAL.warnSoft : "#ffffff"} stroke={c} strokeWidth={3} />
      <T x={x} y={y + r * 0.33} size={r * 0.95} bold color={c}>
        {text}
      </T>
    </g>
  );
}

/** Generador de alterna. */
export function Alterna({ x, y, r = 22, color = TPAL.ink }: { x: number; y: number; r?: number; color?: string }) {
  const a = r * 0.55;
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={r} fill="#ffffff" stroke={color} strokeWidth={3} />
      <path d={`M${q(x - a)},${y} q${q(a / 2)},${q(-a * 1.3)} ${q(a)},0 t${q(a)},0`} fill="none" stroke={color} strokeWidth={2.8} strokeLinecap="round" />
    </g>
  );
}

/** Bornes de una fuente de continua, el positivo en `y1` y el negativo en `y2`. */
export function Bornes({ x, y1, y2, text, tx = x - 14 }: { x: number; y1: number; y2: number; text: string; tx?: number }) {
  return (
    <g pointerEvents="none">
      {[y1, y2].map((y, k) => (
        <g key={y}>
          <circle cx={x} cy={y} r={5} fill="#ffffff" stroke={k ? SUR : NORTE} strokeWidth={3} />
          <T x={x - 14} y={y + 7} size={22} bold color={k ? SUR : NORTE} anchor="end">
            {k ? "−" : "+"}
          </T>
        </g>
      ))}
      <T x={tx} y={(y1 + y2) / 2 + 7} size={20} bold anchor="end">
        {text}
      </T>
    </g>
  );
}

/** Cables de un esquema. */
export const Hilos = ({ d, color = TPAL.ink, width = 3 }: { d: string; color?: string; width?: number }) => <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinejoin="round" strokeLinecap="round" pointerEvents="none" />;
/** Unión de cables. */
export const Nudo = ({ x, y, color = TPAL.ink }: { x: number; y: number; color?: string }) => <circle cx={x} cy={y} r={4.6} fill={color} pointerEvents="none" />;

/** Tres receptores en estrella o en triángulo, con vértices a distancia `r` de (x, y). */
export function Tres({ kind, x, y, r = 84, k = 1, part = "bobina", color }: { kind: "estrella" | "triángulo"; x: number; y: number; r?: number; k?: number; part?: "bobina" | "resistencia"; color?: string }) {
  const v = [-90, 30, 150].map((a) => [x + r * Math.cos(rad(a)), y + r * Math.sin(rad(a))] as const);
  const Pieza = part === "bobina" ? Devanado : Resis;
  return (
    <g>
      {v.map(([ax, ay], i) => {
        const [bx, by] = kind === "estrella" ? [x, y] : v[(i + 1) % 3];
        return <Pieza key={i} x={(ax + bx) / 2} y={(ay + by) / 2} len={q(Math.hypot(bx - ax, by - ay))} deg={q((Math.atan2(by - ay, bx - ax) * 180) / Math.PI)} k={k} color={color ?? FASES[i]} />;
      })}
      {kind === "estrella" ? <Nudo x={x} y={y} /> : v.map(([ax, ay], i) => <Nudo key={i} x={q(ax)} y={q(ay)} />)}
    </g>
  );
}

/** Motor de continua cortado: carcasa, dos polos con sus bobinas, rotor con conductores y, si se pide, colector. */
export function MotorCC({ x, y, colector = false }: { x: number; y: number; colector?: boolean }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={118} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.6} />
      <circle cx={x} cy={y} r={102} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2.2} />
      {[-1, 1].map((s) => (
        <g key={s} strokeLinejoin="round">
          <path d={`M${x + s * 100},${y - 20} H${x + s * 76} V${y - 40} H${x + s * 52} A66,66 0 0 ${s < 0 ? 0 : 1} ${x + s * 52},${y + 40} H${x + s * 76} V${y + 20} H${x + s * 100} Z`} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.2} />
          <rect x={x + s * 88 - 10} y={y - 38} width={20} height={16} rx={2} fill={TPAL.copperMid} stroke={TPAL.copperDark} strokeWidth={2} />
          <rect x={x + s * 88 - 10} y={y + 22} width={20} height={16} rx={2} fill={TPAL.copperMid} stroke={TPAL.copperDark} strokeWidth={2} />
        </g>
      ))}
      <circle cx={x} cy={y} r={58} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.6} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = rad(i * 30 + 15);
        return <Punta key={i} x={x + 47 * Math.cos(a)} y={y + 47 * Math.sin(a)} r={7} cur={Math.cos(a) < 0 ? 1 : -1} />;
      })}
      {colector && (
        <>
          <circle cx={x} cy={y} r={25} fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={2} />
          {Array.from({ length: 6 }, (_, i) => (
            <path key={i} d={`M${q(x + 9 * Math.cos(rad(i * 60)))},${q(y + 9 * Math.sin(rad(i * 60)))} L${q(x + 25 * Math.cos(rad(i * 60)))},${q(y + 25 * Math.sin(rad(i * 60)))}`} stroke={TPAL.copperDark} strokeWidth={3} />
          ))}
          {[-1, 1].map((s) => (
            <rect key={s} x={x - 7} y={s < 0 ? y - 37 : y + 26} width={14} height={11} fill={TPAL.ink} />
          ))}
        </>
      )}
      <circle cx={x} cy={y} r={9} fill={TPAL.steelDark} stroke={TPAL.ink} strokeWidth={2} />
    </g>
  );
}

/** Estator trifásico: anillo con seis ranuras, dos por fase, y la flecha del campo que forman. */
export function Estator({ x, y, r = 92, cur, children }: { x: number; y: number; r?: number; cur?: readonly [number, number, number]; children?: ReactNode }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.4} pointerEvents="none" />
      <circle cx={x} cy={y} r={r * 0.62} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2.2} pointerEvents="none" />
      {[0, 1, 2].flatMap((f) =>
        [0, 1].map((s) => {
          const a = rad(-180 + f * 120 + s * 180);
          const i = cur ? cur[f] * (s ? -1 : 1) : 0;
          return <Punta key={`${f}${s}`} x={x + r * 0.81 * Math.cos(a)} y={y + r * 0.81 * Math.sin(a)} r={q(r * 0.135)} cur={i > 0.05 ? 1 : i < -0.05 ? -1 : 0} color={FASES[f]} />;
        }),
      )}
      {children}
    </g>
  );
}

/** Rotor en jaula de ardilla visto de frente. */
export function Jaula({ x, y, r, deg = 0 }: { x: number; y: number; r: number; deg?: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={r} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.4} />
      {Array.from({ length: 10 }, (_, i) => (
        <circle key={i} cx={q(x + r * 0.78 * Math.cos(rad(i * 36 + deg)))} cy={q(y + r * 0.78 * Math.sin(rad(i * 36 + deg)))} r={q(r * 0.12)} fill={TPAL.copperMid} stroke={TPAL.copperDark} strokeWidth={1.4} />
      ))}
      <circle cx={x} cy={y} r={q(r * 0.2)} fill={TPAL.steelDark} stroke={TPAL.ink} strokeWidth={2} />
    </g>
  );
}

const TERMINALS = [["U1", "V1", "W1"], ["W2", "U2", "V2"]] as const;
/** Caja de bornes de un motor trifásico: en estrella une los tres de abajo; en triángulo, cada uno con el de encima. */
export function Bornero({ x, y, kind, k = 1, bad = false }: { x: number; y: number; kind: "estrella" | "triángulo"; k?: number; bad?: boolean }) {
  const [dx, dy] = [44 * k, 50 * k];
  const plate = (px: number, py: number, w: number, h: number) => <rect key={`${px}${py}`} x={q(px - w / 2)} y={q(py - h / 2)} width={q(w)} height={q(h)} rx={6 * k} fill={bad ? TPAL.warnSoft : TPAL.copperLight} stroke={bad ? TPAL.warn : TPAL.copperDark} strokeWidth={2.2} />;
  return (
    <g pointerEvents="none">
      <rect x={q(x - 82 * k)} y={q(y - 60 * k)} width={q(164 * k)} height={q(120 * k)} rx={7} fill={TPAL.panel} stroke={TPAL.steelStroke} strokeWidth={2.4} />
      {kind === "estrella" ? plate(x, y + dy / 2, 2 * dx + 24 * k, 22 * k) : [-1, 0, 1].map((i) => plate(x + i * dx, y, 22 * k, dy + 24 * k))}
      {TERMINALS.map((row, j) =>
        row.map((name, i) => {
          const [cx, cy] = [x + (i - 1) * dx, y + (j - 0.5) * dy];
          return (
            <g key={name}>
              <circle cx={q(cx)} cy={q(cy)} r={q(7 * k)} fill={FASES[j ? (i + 2) % 3 : i]} stroke={TPAL.ink} strokeWidth={1.8} />
              {k >= 1 && (
                <T x={cx} y={j ? cy + 27 * k : cy - 16 * k} size={15 * k} bold>
                  {name}
                </T>
              )}
            </g>
          );
        }),
      )}
    </g>
  );
}
