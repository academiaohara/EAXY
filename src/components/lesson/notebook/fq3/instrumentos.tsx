"use client";

import type { ReactNode } from "react";
import { C } from "../kit";

export type Figura = { x: number; y: number; w: number; h?: number; opacity?: number };

export function Dibujo({ x, y, w, h = w, opacity, children }: Figura & { children: ReactNode }) {
  return (
    <svg x={x - w / 2} y={y - h / 2} width={w} height={h} viewBox="0 0 64 64" opacity={opacity}
      pointerEvents="none" aria-hidden="true" stroke={C.ink} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round">
      {children}
    </svg>
  );
}

export function Cronometro(props: Figura) {
  return (
    <Dibujo {...props}>
      <path d="M32 6 V15 M12 14 L18 21 M52 14 L46 21" strokeWidth={6} />
      <rect x={24} y={2} width={16} height={7} rx={2} fill="#ef9867" />
      <circle cx={32} cy={36} r={26} fill="#5f91bd" />
      <circle cx={32} cy={36} r={21} fill="white" />
      <path d="M32 36 V16 A20 20 0 0 1 50 45 Z" fill="#ffdbad" stroke="none" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d="M32 17 v3" transform={`rotate(${i * 30} 32 36)`} />)}
      <path d="M28 34 L48 44" stroke="#bc4825" strokeWidth={3} />
      <circle cx={32} cy={36} r={2.5} fill={C.ink} />
    </Dibujo>
  );
}

export function Tierra(props: Figura) {
  return (
    <Dibujo {...props}>
      <circle cx={32} cy={32} r={29} fill="#6ec2ed" />
      <path fill="#65b886" stroke="#226c62" strokeWidth={1.4}
        d="M6 22 L12 13 L22 7 L31 8 L25 16 L19 18 L18 25 L12 24 L16 31 L10 29 Z
           M15 33 L22 31 L31 38 L25 46 L21 54 L18 47 L18 41 L14 37 Z
           M41 7 L51 12 L57 21 L51 26 L46 21 L39 22 L35 18 L42 15 Z
           M37 25 L47 25 L54 35 L49 38 L44 50 L40 45 L40 38 L34 36 L32 30 Z" />
      <path d="M13 44 Q33 65 57 33 Q53 58 31 60 Q18 59 13 44" fill="#18427d" opacity={0.19} stroke="none" />
      <path d="M10 28 Q13 14 28 10" stroke="white" opacity={0.7} strokeWidth={3} fill="none" />
    </Dibujo>
  );
}

export function Atomo(props: Figura) {
  return (
    <Dibujo {...props}>
      {[0, 60, 120].map(angle => (
        <g key={angle} transform={`rotate(${angle} 32 32)`}>
          <ellipse cx={32} cy={32} rx={11} ry={29} fill="none" stroke="#35699a" />
          <circle cx={43} cy={32} r={4} fill="#85ceff" />
        </g>
      ))}
      <circle cx={32} cy={32} r={7} fill="#f5895c" />
    </Dibujo>
  );
}

export function Persona(props: Figura) {
  return (
    <Dibujo {...props}>
      <path d="M22 33 L21 61 H29 L32 43 L35 61 H43 L42 33 Z" fill="#425e80" />
      <path d="M24 18 L16 23 L12 39 L18 41 L23 30 L22 37 H42 L41 30 L46 41 L52 39 L48 23 L40 18 Z" fill="#4ab7ad" />
      <circle cx={32} cy={11} r={9} fill="#f4b588" />
      <path d="M23 12 Q20 1 32 1 Q42 1 41 10 L34 6 Z" fill={C.ink} />
    </Dibujo>
  );
}

export function Coche({ x, y, w, h = 48 }: Figura) {
  return (
    <svg x={x - w / 2} y={y - h / 2} width={w} height={h} viewBox="0 0 100 50" pointerEvents="none" aria-hidden="true"
      stroke={C.ink} strokeWidth={1.8} strokeLinejoin="round">
      <path d="M2 19 H15 M7 26 H14 M1 33 H12" stroke={C.curve} />
      <path d="M18 37 V20 L30 18 L42 6 H67 L80 19 L96 25 V37 Z" fill="#f18f56" />
      <path d="M36 19 L45 10 H53 V19 Z M57 10 H65 L74 19 H57 Z" fill="#dff4ff" />
      <path d="M87 26 H95" stroke="white" strokeWidth={4} />
      {[33, 80].map(cx => <circle key={cx} cx={cx} cy={37} r={7} strokeWidth={5} fill="#d7e5ef" />)}
    </svg>
  );
}

export function Regla(props: Figura) {
  return (
    <Dibujo {...props}>
      <g transform="rotate(-32 32 32)">
        <rect x={1} y={22} width={62} height={21} rx={2} fill="#ffd47a" />
        {Array.from({length: 11}, (_, i) => <path key={i} d={`M${7 + 5*i} 23 v${i%5 === 0 ? 10 : 5}`} />)}
      </g>
      <path d="M11 8 L19 4 L49 52 L50 62 L41 57 Z" fill="#55aeae" />
      <path d="M41 57 L49 52 L50 62 Z" fill="#f7cf9f" />
    </Dibujo>
  );
}

export function Prisma(props: Figura) {
  return (
    <Dibujo {...props}>
      <path d="M2 37 L20 30" strokeWidth={3} />
      <path d="M8 49 L27 10 L46 49 Z" fill="#c6edff" />
      <path d="M17 30 H37" stroke="white" strokeWidth={3} />
      {["#d94433", "#f29d16", "#29a470", "#2475d0", "#8545be"].map((color, i) =>
        <path key={color} d={`M37 30 L62 ${32+i*5}`} stroke={color} strokeWidth={3} />)}
    </Dibujo>
  );
}

export function Pieza({ label, pressed, onPress, children }: {
  label: string; pressed?: boolean; onPress: () => void; children: ReactNode;
}) {
  return (
    <g role="button" aria-label={label} aria-pressed={pressed} tabIndex={0} data-notebook-interactive="true"
      style={{cursor: "pointer"}} onClick={onPress}
      onKeyDown={event => {
        if (event.key !== " " && event.key !== "Enter") return;
        event.preventDefault();
        event.stopPropagation();
        if (!event.repeat) onPress();
      }}>
      {children}
    </g>
  );
}
