"use client";

import { CAL, q } from "../uni-calc/dibujo";
import { T } from "../uni-myt/dibujo";
import { OYE, Tierra } from "./capas";

export { Tierra };

/**
 * Símbolos de esquema eléctrico. Cada elemento va centrado en (x, y) y ocupa `2 · MEDIO` px: los hilos se unen en
 * sus extremos (x ∓ MEDIO, o y ∓ MEDIO con `vertical`). Los rótulos van encima (horizontal) o a la derecha (vertical).
 */
export const MEDIO = 24;

type Elemento = { x: number; y: number; vertical?: boolean; texto?: string; color?: string };

function Rotulo({ x, y, vertical, texto, color = CAL.ink, alto = 16 }: Elemento & { alto?: number }) {
  if (!texto) return null;
  return vertical ? (
    <T x={x + alto + 6} y={y + 6} size={17} anchor="start" color={color} bold>{texto}</T>
  ) : (
    <T x={x} y={y - alto - 7} size={17} color={color} bold>{texto}</T>
  );
}

const girado = (x: number, y: number, vertical?: boolean) => `translate(${q(x)} ${q(y)})${vertical ? " rotate(90)" : ""}`;

/** Hilo por una lista de puntos. */
export function Hilo({ puntos, color = CAL.ink }: { puntos: readonly (readonly [number, number])[]; color?: string }) {
  return <polyline points={puntos.map(([x, y]) => `${q(x)},${q(y)}`).join(" ")} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" />;
}

export function Nodo({ x, y, nombre, dx = 0, dy = -10 }: { x: number; y: number; nombre?: string; dx?: number; dy?: number }) {
  return (
    <g>
      <circle cx={q(x)} cy={q(y)} r={4} fill={CAL.ink} />
      {nombre && <T x={x + dx} y={y + dy} size={18} bold>{nombre}</T>}
    </g>
  );
}

export function Resistencia(p: Elemento) {
  return (
    <g>
      <g transform={girado(p.x, p.y, p.vertical)} stroke={p.color ?? CAL.ink} strokeWidth={2} fill="none">
        <line x1={-MEDIO} y1={0} x2={-16} y2={0} />
        <rect x={-16} y={-8} width={32} height={16} fill="#fff" />
        <line x1={16} y1={0} x2={MEDIO} y2={0} />
      </g>
      <Rotulo {...p} alto={10} />
    </g>
  );
}

/** Condensador; con `dielectrico`, relleno entre las armaduras. */
export function Condensador({ dielectrico = false, ...p }: Elemento & { dielectrico?: boolean }) {
  return (
    <g>
      <g transform={girado(p.x, p.y, p.vertical)} stroke={p.color ?? CAL.ink} strokeWidth={2}>
        {dielectrico && <rect x={-6} y={-14} width={12} height={28} fill={OYE.dielectrico} stroke="none" />}
        <line x1={-MEDIO} y1={0} x2={-7} y2={0} />
        <line x1={-7} y1={-16} x2={-7} y2={16} strokeWidth={3.4} />
        <line x1={7} y1={-16} x2={7} y2={16} strokeWidth={3.4} />
        <line x1={7} y1={0} x2={MEDIO} y2={0} />
      </g>
      <Rotulo {...p} alto={18} />
    </g>
  );
}

/** Pila ideal: la placa larga es el positivo (a la izquierda o arriba; al revés con `invertida`). */
export function Pila({ invertida = false, ...p }: Elemento & { invertida?: boolean }) {
  const largo = invertida ? 5 : -5;
  return (
    <g>
      <g transform={girado(p.x, p.y, p.vertical)} stroke={p.color ?? CAL.ink}>
        <line x1={-MEDIO} y1={0} x2={-5} y2={0} strokeWidth={2} />
        <line x1={largo} y1={-16} x2={largo} y2={16} strokeWidth={2.2} />
        <line x1={-largo} y1={-8} x2={-largo} y2={8} strokeWidth={5.5} />
        <line x1={5} y1={0} x2={MEDIO} y2={0} strokeWidth={2} />
      </g>
      <Rotulo {...p} alto={18} />
    </g>
  );
}

/** Interruptor; con `onPress` es un botón. */
export function Interruptor({ abierto, label, onPress, ...p }: Elemento & { abierto: boolean; label?: string; onPress?: () => void }) {
  return (
    <g
      {...(onPress
        ? {
            role: "button",
            tabIndex: 0,
            "aria-label": label,
            style: { cursor: "pointer" },
            onClick: onPress,
            onKeyDown: (e: React.KeyboardEvent) => {
              if (e.key !== "Enter" && e.key !== " ") return;
              e.preventDefault();
              onPress();
            },
          }
        : {})}
    >
      <g transform={girado(p.x, p.y, p.vertical)} stroke={p.color ?? CAL.ink} strokeWidth={2.4}>
        <rect x={-MEDIO} y={-22} width={2 * MEDIO} height={34} fill="#fff" fillOpacity={0.01} stroke="none" />
        <line x1={-MEDIO} y1={0} x2={-14} y2={0} />
        <line x1={14} y1={0} x2={MEDIO} y2={0} />
        <line x1={-14} y1={0} x2={abierto ? 10 : 14} y2={abierto ? -17 : 0} stroke={onPress ? CAL.p : (p.color ?? CAL.ink)} strokeWidth={3} />
        <circle cx={-14} cy={0} r={3.2} fill="#fff" />
        <circle cx={14} cy={0} r={3.2} fill="#fff" />
      </g>
      <Rotulo {...p} alto={20} />
    </g>
  );
}

/** Flecha de corriente sobre un hilo; `ang` en grados, 0 = derecha, 90 = arriba. */
export function Corriente({ x, y, ang = 0, texto, dx = 0, dy = -12, color = OYE.I }: { x: number; y: number; ang?: number; texto?: string; dx?: number; dy?: number; color?: string }) {
  return (
    <g>
      <path d="M 9 0 L -7 -7 L -7 7 Z" fill={color} transform={`translate(${q(x)} ${q(y)}) rotate(${-ang})`} />
      {texto && <T x={x + dx} y={y + dy} size={17} color={color} bold>{texto}</T>}
    </g>
  );
}
