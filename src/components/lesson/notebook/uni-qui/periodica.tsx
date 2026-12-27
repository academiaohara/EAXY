/** Química; mapa de la tabla periódica: grupos principales (s y p) de los periodos 1 a 5. */
import { CAL } from "../uni-calc/dibujo";
import { T } from "../uni-myt/dibujo";

const FILAS: (string | null)[][] = [
  ["H", null, null, null, null, null, null, "He"],
  ["Li", "Be", "B", "C", "N", "O", "F", "Ne"],
  ["Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar"],
  ["K", "Ca", "Ga", "Ge", "As", "Se", "Br", "Kr"],
  ["Rb", "Sr", "In", "Sn", "Sb", "Te", "I", "Xe"],
];
const GRUPOS = ["1", "2", "13", "14", "15", "16", "17", "18"];
const CW = 50;
const CH = 38;
const HUECO = 12;

/** Ancho total: 412 px. `marca` colorea elementos por su símbolo. */
export function TablaP({ x, y, marca = {} }: { x: number; y: number; marca?: Record<string, string> }) {
  const cx = (g: number) => x + g * CW + (g >= 2 ? HUECO : 0);
  return (
    <g>
      {GRUPOS.map((n, g) => (
        <T key={n} x={cx(g) + CW / 2} y={y - 6} size={14} color={CAL.muted}>{n}</T>
      ))}
      {FILAS.map((fila, p) =>
        fila.map((s, g) =>
          s ? (
            <g key={s}>
              <rect x={cx(g) + 1} y={y + p * CH + 1} width={CW - 2} height={CH - 2} rx={3} fill={marca[s] ? `${marca[s]}26` : CAL.card} stroke={marca[s] ?? CAL.cardBorder} strokeWidth={marca[s] ? 2.4 : 1.2} />
              <T x={cx(g) + CW / 2} y={y + p * CH + 25} size={17} bold={Boolean(marca[s])}>{s}</T>
            </g>
          ) : null,
        ),
      )}
      <path d={`M ${x + 2 * CW + HUECO / 2} ${y + CH} V ${y + 5 * CH}`} stroke={CAL.muted} strokeDasharray="4 4" />
    </g>
  );
}
