"use client";

import { TPAL, q } from "../tec1/dibujo-tec";
import { T } from "../tec3/hoja";

/** Piezas de neumática y oleohidráulica (unidades 8 y 9): cilindro, distribuidor, mandos y manómetro. */

export const AIRE = "#bfdbfe";
export const ACEITE = "#fcd38a";

/** Cilindro tumbado de `w` × `h` con el émbolo en `pos` (0 recogido, 1 fuera). El vástago sale por la derecha. */
export function Embolo({ x, y, w = 120, h = 46, pos, muelle = false, tras, del, color = TPAL.ink, rod = 10 }: { x: number; y: number; w?: number; h?: number; pos: number; muelle?: boolean; tras?: string; del?: string; color?: string; rod?: number }) {
  const px = x + 6 + pos * (w - 24);
  const right = px + 12;
  const zig = Array.from({ length: 9 }, (_, k) => `${q(right + ((x + w - right) * k) / 8)},${q(y + h / 2 + (k % 2 ? 1 : -1) * h * 0.32)}`).join(" L");
  return (
    <g pointerEvents="none">
      <rect x={x} y={y} width={w} height={h} fill="#ffffff" />
      {tras && <rect x={x} y={y} width={q(px - x)} height={h} fill={tras} />}
      {del && <rect x={q(right)} y={y} width={q(x + w - right)} height={h} fill={del} />}
      {muelle && <path d={`M${zig}`} fill="none" stroke={TPAL.steelStroke} strokeWidth={2.4} strokeLinejoin="round" />}
      <rect x={q(right)} y={q(y + h / 2 - rod / 2)} width={w} height={rod} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.8} />
      <rect x={q(px)} y={y + 2} width={12} height={h - 4} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1.6} />
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={color} strokeWidth={3} />
    </g>
  );
}

export type TipoValvula = "2/2" | "3/2" | "4/2" | "5/2" | "4/3";
type Via = Record<string, readonly [number, number]>;
const CUATRO: Via = { 4: [0.3, 0], 2: [0.7, 0], 1: [0.3, 1], 3: [0.7, 1] };
const VIAS: Record<TipoValvula, Via> = {
  "2/2": { 2: [0.5, 0], 1: [0.5, 1] },
  "3/2": { 2: [0.3, 0], 1: [0.3, 1], 3: [0.7, 1] },
  "4/2": CUATRO,
  "5/2": { 4: [0.3, 0], 2: [0.7, 0], 5: [0.14, 1], 1: [0.5, 1], 3: [0.86, 1] },
  "4/3": CUATRO,
};
/** Conexiones de cada posición: «12» une 1 con 2; «x3» cierra la vía 3. */
const PASOS: Record<TipoValvula, readonly (readonly string[])[]> = {
  "2/2": [["12"], ["x1", "x2"]],
  "3/2": [["12", "x3"], ["23", "x1"]],
  "4/2": [["14", "23"], ["12", "43"]],
  "5/2": [["14", "23", "x5"], ["12", "45", "x3"]],
  "4/3": [["14", "23"], ["x1", "x2", "x3", "x4"], ["12", "43"]],
};

/** Distribuidor normalizado. (x, y) es la esquina superior izquierda; `act`, la casilla conectada a los tubos. */
export function Distribuidora({ x, y, s = 52, tipo, act, nums = 15, color = TPAL.ink, tubos = true, arriba = true }: { x: number; y: number; s?: number; tipo: TipoValvula; act: number; nums?: number; color?: string; tubos?: boolean; arriba?: boolean }) {
  const vias = VIAS[tipo];
  return (
    <g pointerEvents="none">
      {PASOS[tipo].map((pasos, k) => {
        const at = (via: string) => [x + (k + vias[via][0]) * s, y + vias[via][1] * s] as const;
        return (
          <g key={k}>
            <rect x={x + k * s} y={y} width={s} height={s} fill={k === act ? TPAL.blueprintSoft : "#ffffff"} stroke={color} strokeWidth={2.6} />
            {pasos.map((p) => {
              if (p[0] === "x") {
                const [px, py] = at(p[1]);
                const d = vias[p[1]][1] ? -1 : 1;
                return <path key={p} d={`M${q(px)},${py} v${d * s * 0.2} M${q(px - s * 0.09)},${q(py + d * s * 0.2)} h${q(s * 0.18)}`} stroke={color} strokeWidth={2.2} />;
              }
              const [ax, ay] = at(p[0]);
              const [bx, by] = at(p[1]);
              const a = Math.atan2(by - ay, bx - ax);
              const tip = (d: number) => `${q(bx - 9 * Math.cos(a + d))},${q(by - 9 * Math.sin(a + d))}`;
              return (
                <g key={p}>
                  <path d={`M${q(ax)},${ay} L${q(bx - 6 * Math.cos(a))},${q(by - 6 * Math.sin(a))}`} stroke={color} strokeWidth={2.2} />
                  <path d={`M${q(bx)},${by} L${tip(0.42)} L${tip(-0.42)} Z`} fill={color} />
                </g>
              );
            })}
          </g>
        );
      })}
      {tubos &&
        Object.entries(vias).map(([via, [vx, vy]]) => (
          <g key={via}>
            <path d={`M${q(x + (act + vx) * s)},${y + vy * s} v${vy ? 12 : -12}`} stroke={color} strokeWidth={2.4} />
            {nums > 0 && (arriba || vy > 0) && (
              <T x={x + (act + vx) * s} y={vy ? y + s + 13 + nums * 0.8 : y - 17} size={nums} bold color={TPAL.muted}>
                {via}
              </T>
            )}
          </g>
        ))}
    </g>
  );
}

export type Accion = "muelle" | "pulsador" | "rodillo" | "eléctrico" | "neumático" | "palanca";
/** Mando dibujado al costado de una válvula de lado `s`; `lado` −1 a la izquierda, 1 a la derecha. (x, y) es el centro del costado. */
export function Accionamiento({ x, y, tipo, lado, color = TPAL.ink }: { x: number; y: number; tipo: Accion; lado: 1 | -1; color?: string }) {
  const L = (d: number) => q(x + lado * d);
  return (
    <g pointerEvents="none" fill="none" stroke={color} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round">
      {tipo === "muelle" && <path d={`M${L(0)},${y} L${L(5)},${y - 9} L${L(11)},${y + 9} L${L(17)},${y - 9} L${L(23)},${y + 9} L${L(28)},${y}`} />}
      {tipo === "pulsador" && <path d={`M${L(0)},${y - 5} H${L(22)} M${L(0)},${y + 5} H${L(22)} M${L(22)},${y - 13} V${y + 13} Q${L(36)},${y} ${L(22)},${y - 13}`} />}
      {tipo === "palanca" && <path d={`M${L(0)},${y - 5} H${L(20)} M${L(0)},${y + 5} H${L(20)} M${L(20)},${y + 9} V${y - 9} L${L(32)},${y - 24}`} />}
      {tipo === "rodillo" && (
        <>
          <path d={`M${L(0)},${y - 5} H${L(17)} M${L(0)},${y + 5} H${L(17)}`} />
          <circle cx={L(25)} cy={y} r={8} fill="#ffffff" />
        </>
      )}
      {tipo === "eléctrico" && <path d={`M${L(0)},${y - 11} H${L(26)} V${y + 11} H${L(0)} M${L(8)},${y + 11} L${L(18)},${y - 11}`} />}
      {tipo === "neumático" && (
        <>
          <path d={`M${L(0)},${y - 11} H${L(24)} V${y + 11} H${L(0)}`} />
          <path d={`M${L(4)},${y} L${L(16)},${y - 7} V${y + 7} Z`} />
        </>
      )}
    </g>
  );
}

/** Manómetro con la aguja en `v` de `max`. */
export function Manometro({ x, y, r = 34, v, max, text, color = TPAL.blueprint }: { x: number; y: number; r?: number; v: number; max: number; text?: string; color?: string }) {
  const a = ((-225 + 270 * Math.max(0, Math.min(1, v / max))) * Math.PI) / 180;
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={r} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={3} />
      {Array.from({ length: 7 }, (_, k) => {
        const t = ((-225 + 45 * k) * Math.PI) / 180;
        return <path key={k} d={`M${q(x + r * 0.76 * Math.cos(t))},${q(y + r * 0.76 * Math.sin(t))} L${q(x + r * 0.9 * Math.cos(t))},${q(y + r * 0.9 * Math.sin(t))}`} stroke={TPAL.steelStroke} strokeWidth={1.8} />;
      })}
      <path d={`M${x},${y} L${q(x + r * 0.7 * Math.cos(a))},${q(y + r * 0.7 * Math.sin(a))}`} stroke={color} strokeWidth={3.4} strokeLinecap="round" />
      <circle cx={x} cy={y} r={3.6} fill={TPAL.ink} />
      {text && (
        <T x={x} y={y + r + 21} size={19} bold color={color}>
          {text}
        </T>
      )}
    </g>
  );
}

/** Fuente de presión: círculo con un triángulo que apunta arriba. */
export function Fuente({ x, y, r = 11, aceite = false }: { x: number; y: number; r?: number; aceite?: boolean }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={r} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2.2} />
      <path d={`M${x},${q(y - r + 2)} L${q(x + r * 0.62)},${q(y + r * 0.35)} H${q(x - r * 0.62)} Z`} fill={aceite ? TPAL.ink : "#ffffff"} stroke={TPAL.ink} strokeWidth={1.8} />
    </g>
  );
}

/** Gota de agua. */
export const Gota = ({ x, y, k = 1 }: { x: number; y: number; k?: number }) => <path d={`M${x},${q(y - 11 * k)} C${q(x + 10 * k)},${q(y + 1 * k)} ${q(x + 5 * k)},${q(y + 8 * k)} ${x},${q(y + 8 * k)} C${q(x - 5 * k)},${q(y + 8 * k)} ${q(x - 10 * k)},${q(y + 1 * k)} ${x},${q(y - 11 * k)} Z`} fill={TPAL.water} pointerEvents="none" />;

/** Depósito de aceite abierto: el símbolo al que descargan las válvulas. (x, y) es el centro de su fondo. */
export const Deposito = ({ x, y, w = 30 }: { x: number; y: number; w?: number }) => <path d={`M${x - w / 2},${y - w * 0.45} V${y} H${x + w / 2} V${y - w * 0.45}`} fill="none" stroke={TPAL.ink} strokeWidth={2.6} pointerEvents="none" />;

/** Tanque con aceite hasta la altura `nivel` (de 0 a 1). */
export function Tanque({ x, y, w, h, nivel }: { x: number; y: number; w: number; h: number; nivel: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x} y={q(y + h * (1 - nivel))} width={w} height={q(h * nivel)} fill={ACEITE} />
      <path d={`M${x},${y} V${y + h} H${x + w} V${y}`} fill="none" stroke={TPAL.steelStroke} strokeWidth={4} strokeLinejoin="round" />
    </g>
  );
}
