"use client";

import type { ReactNode } from "react";
import { CAL } from "../uni-calc/dibujo";
import { T, pulsable } from "./dibujo";

/**
 * El ordenador y las redes dibujados (illi university, Fundamentos de Informática; Tema 5): bloques del esquema de Von
 * Neumann, buses como flechas anchas y los aparatos en SVG técnico, todos en un recuadro de unos 60 × 44 centrado.
 */

const TINTE: Record<string, string> = { [CAL.f]: CAL.fTint, [CAL.ok]: CAL.okTint, [CAL.g]: CAL.gTint, [CAL.p]: CAL.pTint, [CAL.bad]: CAL.badTint };
export const tinte = (color: string) => TINTE[color] ?? CAL.card;

/** Bloque de un esquema: nombre y, debajo, una pista. Con `onPress` es un hueco que se rellena pulsando. */
export function Bloque({ x, y, w, h, n, sub, color = CAL.f, size = 18, subSize = 15, onPress, label }: {
  x: number;
  y: number;
  w: number;
  h: number;
  n: string;
  sub?: string;
  color?: string;
  size?: number;
  subSize?: number;
  onPress?: () => void;
  label?: string;
}) {
  const vacio = n === "—";
  const my = y + h / 2;
  return (
    <g {...pulsable(`${label ?? n}: ${n}`, onPress)}>
      <rect x={x + 3} y={y + 4} width={w} height={h} rx={7} fill="#dbe3ec" />
      <rect x={x} y={y} width={w} height={h} rx={7} fill={tinte(color)} stroke={color} strokeWidth={1.7} strokeDasharray={vacio ? "6 5" : undefined} />
      <T x={x + w / 2} y={sub ? my - 1 : my + size * 0.34} size={size} bold color={color}>{n}</T>
      {sub && <T x={x + w / 2} y={my + subSize + 1} size={subSize} color={CAL.muted}>{sub}</T>}
    </g>
  );
}

/** Recuadro con título que agrupa varios bloques: la CPU, una sala, una red. */
export function Marco({ x, y, w, h, n, color = CAL.axis, size = 18, children }: { x: number; y: number; w: number; h: number; n: string; color?: string; size?: number; children?: ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="#fff" stroke={color} strokeWidth={1.7} />
      <T x={x + w / 2} y={y + size + 3} size={size} bold color={color}>{n}</T>
      {children}
    </g>
  );
}

/** Bus: flecha ancha, horizontal o vertical, con punta en el destino y, si es `doble`, en los dos extremos. */
export function Bus({ x1, y1, x2, y2, g = 14, color = CAL.f, doble = false, apagado = false }: { x1: number; y1: number; x2: number; y2: number; g?: number; color?: string; doble?: boolean; apagado?: boolean }) {
  const vertical = x1 === x2;
  const largo = vertical ? y2 - y1 : x2 - x1;
  const s = Math.sign(largo);
  const L = Math.abs(largo);
  const m = g / 2;
  const c = g * 0.95; // largo de la punta
  const cuerpo: [number, number][] = [
    ...(doble ? ([[c, -m], [c, -g], [0, 0], [c, g], [c, m]] as [number, number][]) : ([[0, -m], [0, m]] as [number, number][])),
    [L - c, m], [L - c, g], [L, 0], [L - c, -g], [L - c, -m],
  ];
  const pts = cuerpo.map(([a, b]) => (vertical ? `${x1 + b},${y1 + s * a}` : `${x1 + s * a},${y1 + b}`)).join(" ");
  return <polygon points={pts} fill={apagado ? CAL.card : tinte(color)} stroke={apagado ? "#cbd5e1" : color} strokeWidth={1.5} strokeLinejoin="round" />;
}

/** Cable entre dos puntos: recto o con un codo a la altura `codo`. */
export function Cable({ x1, y1, x2, y2, codo, color = "#475569", dashed = false }: { x1: number; y1: number; x2: number; y2: number; codo?: number; color?: string; dashed?: boolean }) {
  return <path d={codo === undefined ? `M ${x1} ${y1} L ${x2} ${y2}` : `M ${x1} ${y1} V ${codo} H ${x2} V ${y2}`} fill="none" stroke={color} strokeWidth={2.4} strokeLinejoin="round" strokeDasharray={dashed ? "5 5" : undefined} />;
}

/** Ondas de WiFi que salen de un punto hacia arriba. */
export function Ondas({ x, y, color = CAL.p, n = 3, r = 8 }: { x: number; y: number; color?: string; n?: number; r?: number }) {
  return (
    <g fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round">
      {Array.from({ length: n }, (_, k) => {
        const a = r * (k + 1);
        return <path key={k} d={`M ${x - a} ${y - a * 0.6} A ${a * 1.2} ${a * 1.2} 0 0 1 ${x + a} ${y - a * 0.6}`} />;
      })}
    </g>
  );
}

const L = "#334155"; // contorno
const GRIS = "#e2e8f0";
const PLACA = "#d5ecdd";
const VERDE = "#2f7d57";
const ORO = "#e0b04a";
const CHIP = "#475569";
const CIELO = "#dbeafe";

const pines = (n: number, x0: number, paso: number, y: number, h = 4, w = 3) => Array.from({ length: n }, (_, k) => <rect key={`p${k}${y}`} x={x0 + k * paso} y={y} width={w} height={h} fill={ORO} />);

const DIBUJOS = {
  teclado: (
    <>
      <rect x={-31} y={-13} width={62} height={27} rx={4} fill={GRIS} stroke={L} strokeWidth={1.5} />
      {[0, 1].map((f) => Array.from({ length: 9 }, (_, k) => <rect key={`${f}${k}`} x={-27 + k * 6.1} y={-9 + f * 7} width={4.6} height={5} rx={1} fill="#fff" stroke={L} strokeWidth={0.7} />))}
      <rect x={-15} y={5} width={30} height={5} rx={1} fill="#fff" stroke={L} strokeWidth={0.7} />
    </>
  ),
  raton: (
    <>
      <path d="M 0 -17 C 0 -24 8 -22 10 -26" fill="none" stroke={L} strokeWidth={1.5} />
      <rect x={-12} y={-17} width={24} height={36} rx={12} fill={GRIS} stroke={L} strokeWidth={1.5} />
      <path d="M -12 -3 H 12 M 0 -17 V -3" stroke={L} strokeWidth={1.1} />
      <rect x={-2} y={-13} width={4} height={7} rx={2} fill={CAL.f} />
    </>
  ),
  pantalla: (
    <>
      <path d="M -5 12 h 10 l 2 7 h 6 v 3 h -26 v -3 h 6 Z" fill={GRIS} stroke={L} strokeWidth={1.3} strokeLinejoin="round" />
      <rect x={-29} y={-22} width={58} height={35} rx={3} fill={L} />
      <rect x={-26} y={-19} width={52} height={29} fill={CIELO} />
      <path d="M -20 -11 h 24 M -20 -5 h 32 M -20 1 h 18" stroke={CAL.f} strokeWidth={2} strokeLinecap="round" />
    </>
  ),
  impresora: (
    <>
      <path d="M -15 -8 V -23 H 15 V -8 Z" fill="#fff" stroke={L} strokeWidth={1.3} />
      <rect x={-27} y={-9} width={54} height={21} rx={4} fill={GRIS} stroke={L} strokeWidth={1.5} />
      <path d="M -17 5 H 17 L 20 21 H -20 Z" fill="#fff" stroke={L} strokeWidth={1.3} strokeLinejoin="round" />
      <path d="M -12 11 h 24 M -13 16 h 17" stroke={CAL.f} strokeWidth={1.4} />
      <circle cx={20} cy={-3} r={2} fill={CAL.ok} />
    </>
  ),
  altavoz: (
    <>
      <rect x={-14} y={-23} width={28} height={45} rx={3} fill={GRIS} stroke={L} strokeWidth={1.5} />
      <circle cx={0} cy={-13} r={5} fill={CHIP} />
      <circle cx={0} cy={7} r={10.5} fill={CHIP} />
      <circle cx={0} cy={7} r={4} fill={GRIS} />
    </>
  ),
  microfono: (
    <>
      <path d="M -12 -4 V 0 A 12 12 0 0 0 12 0 V -4 M 0 12 V 20 M -9 21 H 9" fill="none" stroke={L} strokeWidth={2} strokeLinecap="round" />
      <rect x={-7} y={-24} width={14} height={30} rx={7} fill={GRIS} stroke={L} strokeWidth={1.5} />
      <path d="M -7 -14 H 7 M -7 -9 H 7" stroke={L} strokeWidth={1} />
    </>
  ),
  tactil: (
    <>
      <rect x={-17} y={-24} width={34} height={47} rx={5} fill={L} />
      <rect x={-13.5} y={-19} width={27} height={36} fill={CIELO} />
      <circle cx={2} cy={0} r={9} fill="none" stroke={CAL.p} strokeWidth={1.4} />
      <circle cx={2} cy={0} r={4} fill={CAL.p} />
    </>
  ),
  hdd: (
    <>
      <rect x={-27} y={-21} width={54} height={42} rx={4} fill={GRIS} stroke={L} strokeWidth={1.5} />
      <circle cx={-6} cy={0} r={17} fill="#f8fafc" stroke="#64748b" strokeWidth={1.3} />
      <circle cx={-6} cy={0} r={10.5} fill="none" stroke="#cbd5e1" strokeWidth={1} />
      <circle cx={-6} cy={0} r={4} fill={CHIP} />
      <path d="M 20 14 L 2 -5" stroke={CAL.g} strokeWidth={3.4} strokeLinecap="round" />
      <circle cx={20} cy={14} r={4} fill={CAL.g} />
    </>
  ),
  ssd: (
    <>
      <rect x={-29} y={-14} width={58} height={28} rx={2} fill={PLACA} stroke={VERDE} strokeWidth={1.5} />
      {[-19, -4].map((x) => <rect key={x} x={x} y={-9} width={12} height={18} rx={1} fill={CHIP} />)}
      <rect x={12} y={-5} width={9} height={10} rx={1} fill={CHIP} />
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={24.5} y={-11 + k * 3.8} width={4.5} height={2.2} fill={ORO} />)}
    </>
  ),
  usb: (
    <>
      <rect x={-26} y={-9} width={36} height={18} rx={4} fill={CAL.fTint} stroke={L} strokeWidth={1.5} />
      <rect x={10} y={-6.5} width={16} height={13} fill={GRIS} stroke={L} strokeWidth={1.4} />
      <rect x={14} y={-3.5} width={3} height={2.6} fill={L} />
      <rect x={14} y={1} width={3} height={2.6} fill={L} />
    </>
  ),
  dvd: (
    <>
      <circle r={22} fill="#eef2f7" stroke={L} strokeWidth={1.5} />
      <path d="M 0 0 L 14 -17 A 22 22 0 0 1 21 -7 Z" fill={CAL.pTint} />
      <circle r={15} fill="none" stroke="#cbd5e1" strokeWidth={1} />
      <circle r={7} fill="#fff" stroke={L} strokeWidth={1.2} />
      <circle r={2.6} fill={L} />
    </>
  ),
  ram: (
    <>
      <path d="M -31 -11 H 31 V 11 H 3 V 7 H -1 V 11 H -31 Z" fill={PLACA} stroke={VERDE} strokeWidth={1.5} strokeLinejoin="round" />
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-27.5 + k * 9.3} y={-7} width={7} height={9} rx={1} fill={CHIP} />)}
      {pines(7, -29, 3.8, 6, 5, 2.4)}
      {pines(6, 6, 3.9, 6, 5, 2.4)}
    </>
  ),
  tarjeta: (
    <>
      <rect x={-25} y={-15} width={46} height={27} rx={2} fill={PLACA} stroke={VERDE} strokeWidth={1.5} />
      <rect x={-9} y={-9} width={14} height={14} rx={1} fill={CHIP} />
      <rect x={13} y={-9} width={16} height={15} rx={1} fill="#cbd5e1" stroke={L} strokeWidth={1.3} />
      <path d="M 17 3 V -3 H 19.5 V -5.5 H 22.5 V -3 H 25 V 3 Z" fill={L} />
      {pines(8, -20, 4, 12, 5)}
    </>
  ),
  placa: (
    <>
      <rect x={-24} y={-24} width={48} height={48} rx={3} fill={PLACA} stroke={VERDE} strokeWidth={1.5} />
      <rect x={-17} y={-17} width={18} height={18} fill={GRIS} stroke={L} strokeWidth={1.2} />
      <rect x={-13} y={-13} width={10} height={10} fill={CHIP} />
      {[8, 14].map((x) => <rect key={x} x={x} y={-18} width={3.4} height={22} fill={CHIP} />)}
      {[9, 15].map((y) => <rect key={y} x={-17} y={y} width={26} height={3} fill={CHIP} />)}
      <circle cx={17} cy={14} r={3.6} fill={ORO} />
    </>
  ),
  ventilador: (
    <>
      <rect x={-22} y={-22} width={44} height={44} rx={5} fill={GRIS} stroke={L} strokeWidth={1.5} />
      <circle r={19} fill="#fff" stroke={L} strokeWidth={1.2} />
      {[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M 0 -4 C -9 -9 -8 -17 1 -17 C 8 -16 6 -8 0 -4 Z" fill={CHIP} />)}
      <circle r={5} fill={CAL.f} />
    </>
  ),
  pc: (
    <>
      <path d="M -13 13 h 8 l 2 6 h 5 v 3 h -22 v -3 h 5 Z" fill={GRIS} stroke={L} strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={-31} y={-17} width={42} height={30} rx={3} fill={L} />
      <rect x={-28} y={-14} width={36} height={24} fill={CIELO} />
      <rect x={15} y={-20} width={16} height={42} rx={2} fill={GRIS} stroke={L} strokeWidth={1.4} />
      <path d="M 18.5 -14 h 9 M 18.5 -9 h 9" stroke={L} strokeWidth={1.3} />
      <circle cx={23} cy={13} r={2.2} fill={CAL.ok} />
    </>
  ),
  portatil: (
    <>
      <rect x={-22} y={-20} width={44} height={30} rx={3} fill={L} />
      <rect x={-19} y={-17} width={38} height={24} fill={CIELO} />
      <path d="M -22 10 H 22 L 30 19 H -30 Z" fill={GRIS} stroke={L} strokeWidth={1.4} strokeLinejoin="round" />
      <path d="M -17 14.5 H 17" stroke={L} strokeWidth={1.4} strokeDasharray="3 1.6" />
    </>
  ),
  router: (
    <>
      <path d="M -20 0 V -23 M 20 0 V -23" stroke={L} strokeWidth={3} strokeLinecap="round" />
      <rect x={-31} y={-3} width={62} height={20} rx={5} fill={CAL.fTint} stroke={L} strokeWidth={1.6} />
      {[-22, -14, -6].map((x) => <circle key={x} cx={x} cy={7} r={2.2} fill={CAL.ok} />)}
      <path d="M 6 7 h 16 m -4 -4 l 4 4 l -4 4" fill="none" stroke={CAL.f} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  switch: (
    <>
      <rect x={-33} y={-12} width={66} height={25} rx={3} fill={GRIS} stroke={L} strokeWidth={1.6} />
      {Array.from({ length: 6 }, (_, k) => <rect key={k} x={-28 + k * 9.6} y={-2} width={7.4} height={8} fill={L} />)}
      {Array.from({ length: 6 }, (_, k) => <circle key={k} cx={-24.3 + k * 9.6} cy={-7} r={1.5} fill={CAL.ok} />)}
    </>
  ),
  acceso: (
    <>
      <ellipse cx={0} cy={11} rx={26} ry={9} fill={GRIS} stroke={L} strokeWidth={1.6} />
      <circle cx={0} cy={11} r={2.4} fill={CAL.ok} />
      <Ondas x={0} y={2} n={3} r={7} />
    </>
  ),
  nube: <path d="M -24 16 A 11 11 0 0 1 -27 -5 A 13 13 0 0 1 -9 -15 A 15 15 0 0 1 16 -11 A 13 13 0 0 1 25 16 Z" fill={CIELO} stroke={CAL.f} strokeWidth={1.7} strokeLinejoin="round" />,
  servidor: (
    <>
      {[-22, -7, 8].map((y) => (
        <g key={y}>
          <rect x={-22} y={y} width={44} height={13} rx={2} fill={GRIS} stroke={L} strokeWidth={1.4} />
          <circle cx={-15} cy={y + 6.5} r={2} fill={CAL.ok} />
          <path d={`M -7 ${y + 6.5} h 23`} stroke={L} strokeWidth={1.6} strokeDasharray="3 2" />
        </g>
      ))}
    </>
  ),
} as const;

export type TipoAparato = keyof typeof DIBUJOS;

/** Un aparato centrado en (x, y), con su nombre debajo si se da. */
export function Aparato({ t, x, y, s = 1, n, size = 16, color = CAL.ink, dy = 0 }: { t: TipoAparato; x: number; y: number; s?: number; n?: string; size?: number; color?: string; dy?: number }) {
  return (
    <g>
      <g transform={`translate(${x} ${y}) scale(${s})`}>{DIBUJOS[t]}</g>
      {n && <T x={x} y={y + 25 * s + size * 0.85 + dy} size={size} bold color={color}>{n}</T>}
    </g>
  );
}

/** Ficha que se pulsa: rectángulo con su texto, discontinuo si está vacía. */
export function Pulsador({ x, y, w, h = 30, texto, label, onPress, ok = false, size = 17 }: { x: number; y: number; w: number; h?: number; texto: string; label: string; onPress: () => void; ok?: boolean; size?: number }) {
  const color = ok ? CAL.ok : CAL.p;
  return (
    <g {...pulsable(`${label}: ${texto}`, onPress)}>
      <rect x={x} y={y} width={w} height={h} rx={7} fill={tinte(color)} stroke={color} strokeWidth={1.5} strokeDasharray={texto === "—" || texto === "?" ? "5 4" : undefined} />
      <T x={x + w / 2} y={y + h / 2 + size * 0.34} size={size} bold color={color}>{texto}</T>
    </g>
  );
}
