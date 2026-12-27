/** Química; estructuras de Lewis: átomos, enlaces, pares libres y cargas formales. */
import { CAL, q } from "../uni-calc/dibujo";
import { T } from "../uni-myt/dibujo";

/** `pares`: ángulo en grados de cada par libre (0 a la derecha, 90 arriba). `q`: carga formal. */
export type AtomoL = { s: string; x: number; y: number; pares?: number[]; q?: string; qx?: number };
export type EnlaceL = readonly [number, number, number];

const polar = (x: number, y: number, ang: number, r: number) => [q(x + r * Math.cos((ang * Math.PI) / 180)), q(y - r * Math.sin((ang * Math.PI) / 180))] as const;

export function Lewis({ atomos, enlaces, verPares = true }: { atomos: AtomoL[]; enlaces: EnlaceL[]; verPares?: boolean }) {
  return (
    <g>
      {enlaces.map(([i, j, orden], k) => {
        const a = atomos[i]!;
        const b = atomos[j]!;
        const L = Math.hypot(b.x - a.x, b.y - a.y) || 1;
        const ux = (b.x - a.x) / L;
        const uy = (b.y - a.y) / L;
        return Array.from({ length: orden }, (_, n) => {
          const off = (n - (orden - 1) / 2) * 7;
          return (
            <line key={`${k}-${n}`} x1={q(a.x + ux * 19 - uy * off)} y1={q(a.y + uy * 19 + ux * off)} x2={q(b.x - ux * 19 - uy * off)} y2={q(b.y - uy * 19 + ux * off)} stroke={CAL.ink} strokeWidth={2.6} />
          );
        });
      })}
      {atomos.map((a, i) => (
        <g key={i}>
          <T x={a.x} y={a.y + 9} size={26} bold>{a.s}</T>
          {verPares &&
            a.pares?.map((ang) => {
              const [px, py] = polar(a.x, a.y, ang, 23);
              return [-5, 5].map((d) => {
                const [cx, cy] = polar(px, py, ang + 90, d);
                return <circle key={`${ang}-${d}`} cx={cx} cy={cy} r={2.8} fill={CAL.p} />;
              });
            })}
          {a.q ? <T x={a.x + (a.qx ?? 23)} y={a.y - 24} size={18} bold color={CAL.bad}>{a.q}</T> : null}
        </g>
      ))}
    </g>
  );
}

/** Corchetes de un ion, con su carga arriba a la derecha. */
export function Corchete({ x, y, w, h, carga }: { x: number; y: number; w: number; h: number; carga: string }) {
  return (
    <g>
      <path d={`M ${x + 10} ${y} H ${x} V ${y + h} H ${x + 10} M ${x + w - 10} ${y} H ${x + w} V ${y + h} H ${x + w - 10}`} fill="none" stroke={CAL.ink} strokeWidth={2.2} />
      <T x={x + w + 16} y={y + 10} size={20} bold color={CAL.bad}>{carga}</T>
    </g>
  );
}
