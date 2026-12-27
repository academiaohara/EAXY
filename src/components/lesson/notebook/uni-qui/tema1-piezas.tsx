import type { ReactNode } from "react";
import { BotonSvg, CAL } from "../uni-calc/dibujo";

/** Texto químico: las cifras tras un símbolo van de subíndice y «^2−» de superíndice. */
export function Q({ x, y, children, size = 18, color = CAL.ink, bold, anchor = "middle" }: { x: number; y: number; children: string; size?: number; color?: string; bold?: boolean; anchor?: "start" | "middle" | "end" }) {
  const trozos = children.split(/(\^\d*[+−]|_[A-Za-z0-9]|(?<=[A-Za-z)\]])\d+)/).filter(Boolean);
  const alturas = trozos.map((t, k) => (t.startsWith("^") ? -size * 0.4 : t.startsWith("_") ? size * 0.22 : k > 0 && /^\d+$/.test(t) && /[A-Za-z)\]]$/.test(trozos[k - 1]!) ? size * 0.22 : 0));
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontWeight={bold ? 700 : 400} textAnchor={anchor}>
      {trozos.map((t, k) => (
        <tspan key={k} dy={alturas[k]! - (alturas[k - 1] ?? 0)} dx={t.startsWith("^") ? 2 : 0} fontSize={alturas[k] ? size * 0.7 : size}>{/^[_^]/.test(t) ? t.slice(1) : t}</tspan>
      ))}
    </text>
  );
}

export function Caja({ x, y, w, h, color = CAL.cardBorder, fill = CAL.card }: { x: number; y: number; w: number; h: number; color?: string; fill?: string }) {
  return <rect x={x} y={y} width={w} height={h} rx={8} fill={fill} stroke={color} strokeWidth={1.8} />;
}

const ATOMOS: Record<string, [string, string]> = { C: ["#475569", "#fff"], H: ["#e2e8f0", "#0f172a"], O: ["#ef4444", "#fff"], N: ["#3b82f6", "#fff"], S: ["#facc15", "#0f172a"] };

export function Atomo({ x, y, el, r = 14 }: { x: number; y: number; el: string; r?: number }) {
  const [fill, tinta] = ATOMOS[el] ?? ["#a855f7", "#fff"];
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={fill} stroke="#334155" strokeWidth={1.4} />
      <text x={x} y={y + r * 0.36} fontSize={r} fontWeight={700} textAnchor="middle" fill={tinta}>{el}</text>
    </g>
  );
}

/** Molécula pequeña centrada en (x, y). */
export function Molecula({ x, y, tipo, r = 12, apagada }: { x: number; y: number; tipo: "H2" | "O2" | "N2" | "H2O" | "NH3" | "CO2" | "CH4"; r?: number; apagada?: boolean }) {
  const d = r * 1.6;
  const formas: Record<typeof tipo, [string, number, number][]> = {
    H2: [["H", -d / 2, 0], ["H", d / 2, 0]],
    O2: [["O", -d / 2, 0], ["O", d / 2, 0]],
    N2: [["N", -d / 2, 0], ["N", d / 2, 0]],
    H2O: [["H", -d, d * 0.5], ["H", d, d * 0.5], ["O", 0, 0]],
    NH3: [["H", -d, d * 0.35], ["H", d, d * 0.35], ["H", 0, d], ["N", 0, 0]],
    CO2: [["O", -d, 0], ["O", d, 0], ["C", 0, 0]],
    CH4: [["H", -d, 0], ["H", d, 0], ["H", 0, -d], ["H", 0, d], ["C", 0, 0]],
  };
  return (
    <g opacity={apagada ? 0.2 : 1}>
      {formas[tipo].map(([el, dx, dy], k) => <Atomo key={k} x={x + dx} y={y + dy} el={el} r={el === "H" ? r * 0.8 : r} />)}
    </g>
  );
}

/** Recipiente con líquido y partículas de soluto. */
export function Matraz({ x, y, w, h, nivel, puntos, fondo = 0, children }: { x: number; y: number; w: number; h: number; nivel: number; puntos: number; fondo?: number; children?: ReactNode }) {
  const top = y + h * (1 - nivel);
  return (
    <g>
      <rect x={x} y={top} width={w} height={y + h - top} fill={CAL.fTint} />
      {Array.from({ length: puntos }, (_, k) => {
        const libre = y + h - top - (fondo ? 18 : 0);
        const cols = Math.ceil(Math.sqrt((puntos * w) / libre));
        const fila = Math.floor(k / cols);
        return <circle key={k} cx={x + (((k % cols) + (fila % 2 ? 0.7 : 0.3)) * w) / cols} cy={top + ((fila + 0.5) * libre) / Math.ceil(puntos / cols)} r={6} fill={CAL.p} />;
      })}
      {Array.from({ length: fondo }, (_, k) => <circle key={k} cx={x + 14 + k * 14} cy={y + h - 8} r={6} fill={CAL.p} />)}
      <path d={`M ${x} ${y} V ${y + h} H ${x + w} V ${y}`} fill="none" stroke="#334155" strokeWidth={2.4} />
      {children}
    </g>
  );
}

/** Contador con botones − y + para un coeficiente o un subíndice. */
export function Contador({ x, y, nombre, valor, min, max, onChange }: { x: number; y: number; nombre: string; valor: number; min: number; max: number; onChange: (v: number) => void }) {
  return (
    <g>
      <BotonSvg x={x - 56} y={y} w={32} h={32} label={`Menos ${nombre}`} text="−" disabled={valor <= min} onPress={() => onChange(Math.max(min, valor - 1))} />
      <text x={x} y={y + 24} fontSize={24} fontWeight={700} textAnchor="middle" fill={CAL.p}>{valor}</text>
      <BotonSvg x={x + 24} y={y} w={32} h={32} label={`Más ${nombre}`} text="+" disabled={valor >= max} onPress={() => onChange(Math.min(max, valor + 1))} />
    </g>
  );
}
