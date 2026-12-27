/** Tabla de contingencia con sus totales, en SVG. Observadas o esperadas. */
import { CAL } from "../uni-calc/dibujo";
import { T, pulsable } from "../uni-inf/dibujo";

type Celda = string | number;
export type TablaContingenciaProps = {
  x: number;
  y: number;
  filas: readonly string[];
  columnas: readonly string[];
  valores: readonly (readonly Celda[])[];
  /** Totales por fila y por columna y total general; sin ellos no se dibuja el margen. */
  totalFila?: readonly Celda[];
  totalColumna?: readonly Celda[];
  total?: Celda;
  labelW?: number;
  cw?: number;
  rh?: number;
  size?: number;
  titulo?: string;
  tono?: (i: number, j: number) => { fill?: string; color?: string } | undefined;
  /** Cabeceras de columna que se pulsan. */
  onColumna?: (j: number) => { label: string; onPress: () => void };
  columnasMarcadas?: readonly number[];
};

const txt = (v: Celda) => (typeof v === "number" ? String(v).replace(".", ",") : v);

export function TablaContingencia({ x, y, filas, columnas, valores, totalFila, totalColumna, total, labelW = 100, cw = 78, rh = 34, size = 16, titulo, tono, onColumna, columnasMarcadas = [] }: TablaContingenciaProps) {
  const cx = (j: number) => x + labelW + cw * j;
  const fy = (i: number) => y + rh * (i + 1);
  const celda = (px: number, py: number, w: number, v: Celda, fill = "#fff", color?: string, bold = false) => (
    <>
      <rect x={px} y={py} width={w} height={rh} fill={fill} stroke={CAL.cardBorder} />
      <T x={px + w / 2} y={py + rh / 2 + 6} size={size} bold={bold} color={color}>{txt(v)}</T>
    </>
  );
  return (
    <g>
      {titulo && <T x={x + (labelW + cw * (columnas.length + (totalFila ? 1 : 0))) / 2} y={y - 10} size={17} bold>{titulo}</T>}
      {columnas.map((c, j) => {
        const boton = onColumna?.(j);
        return (
          <g key={c} {...(boton ? pulsable(boton.label, boton.onPress) : {})}>
            {celda(cx(j), y, cw, c, columnasMarcadas.includes(j) ? CAL.pTint : CAL.fTint, undefined, true)}
          </g>
        );
      })}
      {totalFila && <g>{celda(cx(columnas.length), y, cw, "Total", CAL.gTint, undefined, true)}</g>}
      {filas.map((f, i) => (
        <g key={f}>
          {celda(x, fy(i), labelW, f, CAL.fTint, undefined, true)}
          {columnas.map((c, j) => {
            const t = tono?.(i, j);
            return <g key={c}>{celda(cx(j), fy(i), cw, valores[i]?.[j] ?? "", t?.fill, t?.color, Boolean(t?.color))}</g>;
          })}
          {totalFila && celda(cx(columnas.length), fy(i), cw, totalFila[i] ?? "", CAL.gTint)}
        </g>
      ))}
      {totalColumna && (
        <g>
          {celda(x, fy(filas.length), labelW, "Total", CAL.gTint, undefined, true)}
          {columnas.map((c, j) => <g key={c}>{celda(cx(j), fy(filas.length), cw, totalColumna[j] ?? "", CAL.gTint)}</g>)}
          {total !== undefined && celda(cx(columnas.length), fy(filas.length), cw, total, CAL.gTint, undefined, true)}
        </g>
      )}
    </g>
  );
}
