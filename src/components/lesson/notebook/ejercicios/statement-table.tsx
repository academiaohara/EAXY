import type { ReactNode } from "react";

/**
 * Tabla de datos de un enunciado: los datos por periodo, por trabajo o por artículo en filas y columnas, en lugar de
 * una lista en el texto. La primera columna rotula cada fila; las celdas vacías («») se dejan en blanco.
 */
export function StatementTable({
  caption,
  head,
  rows,
  corner = "",
}: {
  /** Qué recoge la tabla (va encima, pequeño). */
  caption?: string;
  /** Cabeceras de las columnas de datos (sin la primera). */
  head: readonly ReactNode[];
  rows: { label: ReactNode; cells: readonly ReactNode[] }[];
  /** Cabecera de la primera columna. */
  corner?: ReactNode;
}) {
  return (
    <table className="pz-data-table" data-testid="statement-table">
      {caption && <caption>{caption}</caption>}
      <thead>
        <tr>
          <th scope="col">{corner}</th>
          {head.map((h, k) => (
            <th key={k} scope="col">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, r) => (
          <tr key={r}>
            <th scope="row">{row.label}</th>
            {row.cells.map((c, k) => (
              <td key={k}>{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
