/** Salida de R en letra de ancho fijo, como la que aparece en los enunciados de examen. */
import { CAL, q } from "../uni-calc/dibujo";

export type SalidaRProps = {
  x: number;
  y: number;
  w: number;
  /** Orden que se ha ejecutado; se escribe tras «>». */
  orden?: string;
  lineas: string[];
  /** Filas de `lineas` (desde 0) que se resaltan. */
  marca?: number[];
};

/**
 * Devuelve un <g> con la salida de R. La letra (como mucho 15) se encoge para que
 * el renglón más largo quepa en `w`. Alto: `altoSalidaR(lineas.length, orden)`.
 */
export function SalidaR({ x, y, w, orden, lineas, marca = [] }: SalidaRProps) {
  const todas = orden ? [`> ${orden}`, ...lineas] : lineas;
  const largo = Math.max(1, ...todas.map((l) => l.length));
  const size = q(Math.min(15, (w - 20) / (0.6 * largo)));
  const alto = altoSalidaR(lineas.length, orden);
  return (
    <g>
      <rect x={x} y={y} width={w} height={alto} rx={6} fill={CAL.card} stroke={CAL.cardBorder} strokeWidth={1.5} />
      {todas.map((linea, k) => {
        const esOrden = Boolean(orden) && k === 0;
        const resaltada = marca.includes(orden ? k - 1 : k);
        return (
          <g key={k}>
            {resaltada && <rect x={x + 4} y={y + 8 + k * 22} width={w - 8} height={22} rx={3} fill={CAL.gTint} stroke={CAL.g} />}
            <text x={x + 10} y={y + 24 + k * 22} fontSize={size} fontFamily="ui-monospace, Consolas, monospace" fontWeight={resaltada ? 700 : 400}
              fill={esOrden ? CAL.f : CAL.ink} xmlSpace="preserve" style={{ whiteSpace: "pre", fontFamily: "ui-monospace, Consolas, monospace", fontSizeAdjust: "none" }}>
              {linea}
            </text>
          </g>
        );
      })}
    </g>
  );
}

/** Alto del recuadro de `SalidaR`. */
export function altoSalidaR(filas: number, orden?: string): number {
  return (filas + (orden ? 1 : 0)) * 22 + 16;
}
