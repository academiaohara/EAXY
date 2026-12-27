"use client";

import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { T } from "../tec3/hoja";
import { Linea, Zona, en, type Plano, type Punto } from "./aleaciones";
import { Ts } from "./piezas";

/** Piezas comunes de Tecnología Industrial II · 06 Motores térmicos. Circuitos frigoríficos. */

/** Exponente adiabático del aire. */
export const GAMMA = 1.4;
export const K0 = 273;
export const CALOR = "#e2683c";
export const CALIENTE = "#f3b49b";

/** Tramo p·Vⁿ constante desde (v, p) hasta el volumen `to`. */
export const politropica = (v: number, p: number, to: number, exp: number): Punto[] => Array.from({ length: 25 }, (_, k) => v + ((to - v) * k) / 24).map((x) => [x, p * (v / x) ** exp] as const);

/** Ciclo cerrado en un diagrama: área interior, tramos de colores y vértices numerados. */
export function Ciclo({ p, tramos, colors, fill = TPAL.accentSoft, puntos }: { p: Plano; tramos: readonly (readonly Punto[])[]; colors: readonly string[]; fill?: string; puntos?: readonly (readonly [dx: number, dy: number])[] }) {
  return (
    <g pointerEvents="none">
      <Zona p={p} pts={tramos.flat()} fill={fill} />
      {tramos.map((t, k) => (
        <Linea key={k} p={p} pts={t} color={colors[k]} width={4} />
      ))}
      {puntos?.map(([dx, dy], k) => {
        const [x, y] = en(p, tramos[k][0][0], tramos[k][0][1]);
        return (
          <g key={k}>
            <circle cx={x} cy={y} r={5} fill={TPAL.ink} />
            <T x={x + dx} y={y + dy} size={20} bold>
              {String(k + 1)}
            </T>
          </g>
        );
      })}
    </g>
  );
}

/** Ciclo de Carnot esquemático (exponente exagerado para que se vea el área); el eje de presiones no parte de cero. */
export const CARNOT_P: Plano = { x: 70, y: 256, w: 350, h: 200, x0: 0.5, x1: 4.5, y0: -0.8, y1: 4.5 };
export const CARNOT = [politropica(1, 4, 2, 1), politropica(2, 2, 4, 2), politropica(4, 0.5, 2, 1), politropica(2, 1, 1, 2)];

/** Máquina entre dos focos. Con `reverse` lleva calor del frío al caliente gastando trabajo. */
export function Focos({ x, hot, cold, name, qc, qf, w, reverse = false, widths = [7, 5, 4], half = 80, color = TPAL.blueprint }: { x: number; hot: string; cold: string; name: string; qc: string; qf: string; w: string; reverse?: boolean; widths?: readonly [number, number, number]; half?: number; color?: string }) {
  const [a, b, c] = widths;
  return (
    <g pointerEvents="none">
      <rect x={x - half} y={26} width={half * 2} height={38} rx={5} fill={CALIENTE} stroke={TPAL.warn} strokeWidth={2} />
      <rect x={x - half} y={246} width={half * 2} height={38} rx={5} fill={TPAL.waterSoft} stroke={TPAL.water} strokeWidth={2} />
      <circle cx={x} cy={155} r={39} fill={TPAL.blueprintSoft} stroke={color} strokeWidth={2.6} />
      <Ts x={x} y={52} size={19} bold>
        {hot}
      </Ts>
      <Ts x={x} y={272} size={19} bold>
        {cold}
      </Ts>
      <T x={x} y={161} size={name.length > 8 ? 15 : 17} bold color={color}>
        {name}
      </T>
      <ForceArrow x1={x} y1={reverse ? 113 : 67} x2={x} y2={reverse ? 68 : 113} color={CALOR} width={a} />
      <ForceArrow x1={x} y1={reverse ? 243 : 197} x2={x} y2={reverse ? 197 : 243} color={TPAL.water} width={b} />
      <ForceArrow x1={reverse ? x + 92 : x + 43} y1={155} x2={reverse ? x + 43 : x + 92} y2={155} color={TPAL.ok} width={c} />
      <Ts x={x + 16} y={97} size={18} bold color={TPAL.warn} anchor="start">
        {qc}
      </Ts>
      <Ts x={x + 16} y={227} size={18} bold color={TPAL.water} anchor="start">
        {qf}
      </Ts>
      <Ts x={x + 50} y={140} size={18} bold color={TPAL.ok} anchor="start">
        {w}
      </Ts>
    </g>
  );
}

export type Kind = "caldera" | "turbina" | "compresor" | "condensador" | "evaporador" | "bomba" | "valvula" | "camara";
/** Símbolo de un equipo de un circuito, centrado en (x, y). */
export function Equipo({ kind, x, y, bad = false }: { kind: Kind; x: number; y: number; bad?: boolean }) {
  const s = { stroke: bad ? TPAL.warn : TPAL.steelStroke, strokeWidth: 2.4, strokeLinejoin: "round" as const };
  const zig = "M-26,0 L-18,-10 L-8,10 L2,-10 L12,10 L20,-8 L26,0";
  return (
    <g transform={`translate(${q(x)} ${q(y)})`} pointerEvents="none">
      {kind === "caldera" && (
        <>
          <rect x={-33} y={-24} width={66} height={48} rx={4} fill={CALIENTE} {...s} />
          <path d="M-33,-8 H18 V4 H-18" fill="none" stroke={TPAL.water} strokeWidth={4} strokeLinejoin="round" />
          <path d="M-12,22 q-6,-8 1,-14 q0,6 5,4 q6,2 1,10 Z M8,22 q-6,-8 1,-14 q0,6 5,4 q6,2 1,10 Z" fill={CALOR} />
        </>
      )}
      {kind === "camara" && (
        <>
          <rect x={-33} y={-20} width={66} height={40} rx={14} fill={CALIENTE} {...s} />
          <path d="M-8,13 q-12,-14 4,-27 q0,11 9,8 q9,7 0,19 Z" fill={CALOR} />
        </>
      )}
      {kind === "turbina" && <path d="M-22,-13 L22,-28 V28 L-22,13 Z" fill={TPAL.blueprintSoft} {...s} />}
      {kind === "compresor" && <path d="M-22,-28 L22,-13 V13 L-22,28 Z" fill={TPAL.steelMid} {...s} />}
      {(kind === "condensador" || kind === "evaporador") && (
        <>
          <rect x={-33} y={-19} width={66} height={38} rx={4} fill={kind === "condensador" ? "#fbe3d8" : TPAL.waterSoft} {...s} />
          <path d={zig} fill="none" stroke={kind === "condensador" ? CALOR : TPAL.water} strokeWidth={3.4} strokeLinejoin="round" />
        </>
      )}
      {kind === "bomba" && (
        <>
          <circle r={21} fill={TPAL.steelLight} {...s} />
          <path d="M-13,12 L0,-19 L13,12 Z" fill={TPAL.steelDark} />
        </>
      )}
      {kind === "valvula" && (
        <>
          <rect x={-20} y={-15} width={40} height={30} fill="#ffffff" />
          <path d="M-19,-13 L19,13 V-13 L-19,13 Z" fill={TPAL.copperLight} {...s} />
        </>
      )}
    </g>
  );
}

/** Tubería rectangular recorrida en el sentido de las agujas del reloj; cada lado con su color. */
export function Lazo({ l, r, t, b, colors }: { l: number; r: number; t: number; b: number; colors: readonly [top: string, right: string, bottom: string, left: string] }) {
  const [mx, my] = [(l + r) / 2, (t + b) / 2];
  const flecha = (x: number, y: number, deg: number, color: string) => <path key={`${deg}-${x}-${y}`} d="M-6,-8 L7,0 L-6,8 Z" transform={`translate(${q(x)} ${q(y)}) rotate(${deg})`} fill={color} />;
  const mitad = (path: string, color: string) => <path key={path} d={path} fill="none" stroke={color} strokeWidth={5} strokeLinejoin="round" />;
  return (
    <g pointerEvents="none">
      {mitad(`M${mx},${t} H${r} V${my}`, colors[0])}
      {mitad(`M${r},${my} V${b} H${mx}`, colors[1])}
      {mitad(`M${mx},${b} H${l} V${my}`, colors[2])}
      {mitad(`M${l},${my} V${t} H${mx}`, colors[3])}
      {flecha(r, t + 30, 90, colors[0])}
      {flecha(r, b - 30, 90, colors[1])}
      {flecha(l, b - 30, -90, colors[2])}
      {flecha(l, t + 30, -90, colors[3])}
    </g>
  );
}

/** Cilindro de motor con culata, dos válvulas, pistón, biela y manivela girada `deg` grados desde el punto muerto superior. */
export function Cilindro({ x, y, w, stroke, deg, adm = false, esc = false, spark = false, gas = TPAL.waterSoft }: { x: number; y: number; w: number; stroke: number; deg: number; adm?: boolean; esc?: boolean; spark?: boolean; gas?: string }) {
  const [r, L, a] = [stroke / 2, stroke * 1.4, (deg * Math.PI) / 180];
  const gap = stroke * 0.24;
  const ph = stroke * 0.6;
  const yc = y + gap + ph * 0.55 + r + L;
  const pin = yc - r * Math.cos(a) - Math.sqrt(L * L - (r * Math.sin(a)) ** 2);
  const top = pin - ph * 0.55;
  const thin = w < 60 ? 2 : 2.6;
  const valve = (vx: number, open: boolean, color: string) => (
    <g>
      <path d={`M${q(vx)},${q(y - w * 0.28 + (open ? 7 : 0))} V${q(y + (open ? 8 : 1))}`} stroke={color} strokeWidth={thin + 0.6} />
      <path d={`M${q(vx - w * 0.17)},${q(y + (open ? 9 : 2))} h${q(w * 0.34)}`} stroke={color} strokeWidth={thin + 2} strokeLinecap="round" />
    </g>
  );
  return (
    <g strokeLinejoin="round" pointerEvents="none">
      <rect x={q(x - w / 2)} y={y} width={w} height={q(top - y)} fill={gas} />
      <path d={`M${q(x - w / 2)},${q(y + gap + stroke + ph)} V${y} H${q(x + w / 2)} V${q(y + gap + stroke + ph)}`} fill="none" stroke={TPAL.steelStroke} strokeWidth={thin + 1.4} />
      {valve(x - w * 0.27, adm, TPAL.water)}
      {valve(x + w * 0.27, esc, TPAL.copperDark)}
      {spark && <path d={`M${x},${q(y - w * 0.26)} V${y + 2}`} stroke={TPAL.ink} strokeWidth={thin + 1.4} />}
      {spark && <path d={`M${x},${y + 3} v12 M${x - 6},${y + 9} h12 M${x - 4},${y + 5} l8,8 M${x + 4},${y + 5} l-8,8`} stroke={TPAL.warn} strokeWidth={thin - 0.4} strokeLinecap="round" />}
      <circle cx={x} cy={q(yc)} r={q(r + 4)} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={thin - 0.4} />
      <rect x={q(x - w / 2 + 2)} y={q(top)} width={q(w - 4)} height={q(ph)} rx={2} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={thin - 0.4} />
      <path d={`M${q(x - w / 2 + 2)},${q(top + ph * 0.2)} h${q(w - 4)}`} stroke={TPAL.ink} strokeWidth={thin - 0.6} />
      <path d={`M${x},${q(pin)} L${q(x + r * Math.sin(a))},${q(yc - r * Math.cos(a))}`} stroke={TPAL.copperDark} strokeWidth={q(Math.max(4, w * 0.1))} strokeLinecap="round" />
      <path d={`M${x},${q(yc)} L${q(x + r * Math.sin(a))},${q(yc - r * Math.cos(a))}`} stroke={TPAL.ink} strokeWidth={q(Math.max(3, w * 0.07))} strokeLinecap="round" />
      <circle cx={x} cy={q(yc)} r={thin + 1} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.6} />
    </g>
  );
}
