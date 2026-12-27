import { T } from "../uni-myt/dibujo";
import { CAL, q } from "../uni-calc/dibujo";

/** Recta numérica horizontal: `x(v)` pasa de valores a píxeles. */
export const escala = (min: number, max: number, x0 = 40, x1 = 440) => (v: number) => q(x0 + ((v - min) / (max - min)) * (x1 - x0));

export function Eje({ y, marcas, x, abajo = 26 }: { y: number; marcas: readonly { v: number; label: string }[]; x: (v: number) => number; abajo?: number }) {
  return (
    <g>
      <path d={`M 18 ${y} H 462`} stroke={CAL.axis} strokeWidth={1.8} />
      {marcas.map((m) => (
        <g key={m.v}>
          <path d={`M ${x(m.v)} ${y - 7} V ${y + 7}`} stroke={CAL.axis} strokeWidth={1.8} />
          <T x={x(m.v)} y={y + abajo} size={16}>{m.label}</T>
        </g>
      ))}
    </g>
  );
}

/** Intervalo sobre una recta: banda con el extremo izquierdo lleno y el derecho hueco. */
export function Tramo({ x0, x1, y, color = CAL.p, abierto = true }: { x0: number; x1: number; y: number; color?: string; abierto?: boolean }) {
  return (
    <g>
      <path d={`M ${x0} ${y} H ${x1}`} stroke={color} strokeWidth={9} opacity={0.35} />
      <circle cx={x0} cy={y} r={6} fill={color} />
      <circle cx={x1} cy={y} r={6} fill={abierto ? "#fff" : color} stroke={color} strokeWidth={2.4} />
    </g>
  );
}

export function Marca({ x, y, color = CAL.ink }: { x: number; y: number; color?: string }) {
  return <circle cx={x} cy={y} r={6.5} fill={color} />;
}

/** Fila de casillas con las cifras de un número; desde `resaltar` van en rojo. */
export function Cifras({ x, y, texto, resaltar = 99, tono = CAL.f, w = 30 }: { x: number; y: number; texto: string; resaltar?: number; tono?: string; w?: number }) {
  return (
    <g>
      {[...texto].map((c, i) => (
        <g key={i}>
          <rect x={x + i * w} y={y} width={w - 3} height={38} rx={6} fill="#fff" stroke={i >= resaltar ? CAL.bad : tono} strokeWidth={1.6} />
          <T x={x + i * w + (w - 3) / 2} y={y + 27} size={22} bold color={i >= resaltar ? CAL.bad : tono}>{c}</T>
        </g>
      ))}
    </g>
  );
}

export function Caja({ x, y, w, h = 44, texto, color = CAL.f, fill = "#fff", size = 18 }: { x: number; y: number; w: number; h?: number; texto: string; color?: string; fill?: string; size?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={fill} stroke={color} strokeWidth={1.8} />
      <T x={x + w / 2} y={y + h / 2 + size * 0.35} size={size} bold color={color}>{texto}</T>
    </g>
  );
}
