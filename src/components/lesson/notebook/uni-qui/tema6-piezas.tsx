/** Química; Tema 6: perfil de energía y tarjetas de etapas. */
import { q } from "../uni-calc/dibujo";
import { T } from "../uni-myt/dibujo";

/** Altura del perfil en x (0 a 10): reactivos, subida, cima y bajada. */
export function perfil(r: number, cima: number, p: number) {
  return (x: number) => {
    if (x <= 2) return r;
    if (x >= 8) return p;
    const [a, b, t] = x < 5 ? [r, cima, (x - 2) / 3] : [cima, p, (x - 5) / 3];
    return q(a + ((b - a) * (1 - Math.cos(Math.PI * t))) / 2);
  };
}

export type Etapa = { eq: string; tag?: string; color?: string };

/** Etapas de un mecanismo, una tarjeta por etapa. */
export function Etapas({ y, filas, h = 46 }: { y: number; filas: Etapa[]; h?: number }) {
  return (
    <g>
      {filas.map((f, i) => (
        <g key={i}>
          <rect x={30} y={y + i * (h + 10)} width={420} height={h} rx={8} fill="#ffffff" stroke={f.color ?? "#94a3b8"} strokeWidth={2} />
          <T x={f.tag ? 170 : 240} y={y + i * (h + 10) + h / 2 + 7} size={f.eq.length > 24 ? 17 : 19} bold>{f.eq}</T>
          {f.tag && <T x={394} y={y + i * (h + 10) + h / 2 + 6} size={17} color={f.color}>{f.tag}</T>}
        </g>
      ))}
    </g>
  );
}
