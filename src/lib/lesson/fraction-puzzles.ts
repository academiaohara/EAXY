export type FractionPuzzleId =
  | "mitad-desigual"
  | "tercios-sextos"
  | "cuartos-octavos"
  | "triangulo-medianas";

export type FractionPuzzlePiece = {
  id: string;
  /** Ruta SVG (`<path d="...">`) de la pieza. */
  d: string;
  /** Fracción del área total que representa esta pieza (`weightNum / weightDen`). */
  weightNum: number;
  weightDen: number;
  /** Etiqueta de ayuda tras comprobar (p. ej. "1/4"). */
  label: string;
  /** Centro aproximado para mostrar la etiqueta tras comprobar. */
  cx: number;
  cy: number;
};

export type FractionPuzzleDefinition = {
  id: FractionPuzzleId;
  viewBox: string;
  nombreFigura: string;
  pieces: FractionPuzzlePiece[];
};

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) [x, y] = [y, x % y];
  return x || 1;
}

/**
 * Catálogo de puzles conceptuales de fracciones por áreas (estilo Brilliant):
 * enseña que una fracción representa proporción de área, no «contar trozos» sin mirar su tamaño.
 */
export const FRACTION_PUZZLES: Record<FractionPuzzleId, FractionPuzzleDefinition> = {
  /** Cuadrado partido en 1 mitad superior (1/2) y 2 cuartos inferiores (1/4 + 1/4). */
  "mitad-desigual": {
    id: "mitad-desigual",
    viewBox: "0 0 280 280",
    nombreFigura: "la figura",
    pieces: [
      { id: "arriba", d: "M 20 20 H 260 V 140 H 20 Z", weightNum: 1, weightDen: 2, label: "1/2", cx: 140, cy: 80 },
      { id: "abajo-izq", d: "M 20 140 H 140 V 260 H 20 Z", weightNum: 1, weightDen: 4, label: "1/4", cx: 80, cy: 200 },
      { id: "abajo-der", d: "M 140 140 H 260 V 260 H 140 Z", weightNum: 1, weightDen: 4, label: "1/4", cx: 200, cy: 200 },
    ],
  },

  /** Cuadrado en 3 bandas horizontales (1/3 cada una) con la banda central partida en dos (1/6 + 1/6). */
  "tercios-sextos": {
    id: "tercios-sextos",
    viewBox: "0 0 280 280",
    nombreFigura: "la figura",
    pieces: [
      { id: "fila-1", d: "M 20 20 H 260 V 100 H 20 Z", weightNum: 1, weightDen: 3, label: "1/3", cx: 140, cy: 60 },
      { id: "fila-2-izq", d: "M 20 100 H 140 V 180 H 20 Z", weightNum: 1, weightDen: 6, label: "1/6", cx: 80, cy: 140 },
      { id: "fila-2-der", d: "M 140 100 H 260 V 180 H 140 Z", weightNum: 1, weightDen: 6, label: "1/6", cx: 200, cy: 140 },
      { id: "fila-3", d: "M 20 180 H 260 V 260 H 20 Z", weightNum: 1, weightDen: 3, label: "1/3", cx: 140, cy: 220 },
    ],
  },

  /** Cuadrado en 4 columnas (1/4), con las columnas 2.ª y 4.ª partidas por la mitad (1/8 + 1/8). */
  "cuartos-octavos": {
    id: "cuartos-octavos",
    viewBox: "0 0 280 280",
    nombreFigura: "la figura",
    pieces: [
      { id: "col-1", d: "M 20 20 H 80 V 260 H 20 Z", weightNum: 1, weightDen: 4, label: "1/4", cx: 50, cy: 140 },
      { id: "col-2-arr", d: "M 80 20 H 140 V 140 H 80 Z", weightNum: 1, weightDen: 8, label: "1/8", cx: 110, cy: 80 },
      { id: "col-2-aba", d: "M 80 140 H 140 V 260 H 80 Z", weightNum: 1, weightDen: 8, label: "1/8", cx: 110, cy: 200 },
      { id: "col-3", d: "M 140 20 H 200 V 260 H 140 Z", weightNum: 1, weightDen: 4, label: "1/4", cx: 170, cy: 140 },
      { id: "col-4-arr", d: "M 200 20 H 260 V 140 H 200 Z", weightNum: 1, weightDen: 8, label: "1/8", cx: 230, cy: 80 },
      { id: "col-4-aba", d: "M 200 140 H 260 V 260 H 200 Z", weightNum: 1, weightDen: 8, label: "1/8", cx: 230, cy: 200 },
    ],
  },

  /**
   * Triángulo equilátero dividido por sus tres medianas en 6 triángulos de igual área (1/6 cada uno).
   * Vértices: A=(150, 22), B=(24, 240), C=(276, 240).
   * Baricentro G=(150, 167.33); puntos medios M_AB=(87, 131), M_AC=(213, 131), M_BC=(150, 240).
   */
  "triangulo-medianas": {
    id: "triangulo-medianas",
    viewBox: "0 0 300 264",
    nombreFigura: "el triángulo",
    pieces: [
      { id: "t-arr-izq", d: "M 150 22 L 87 131 L 150 167.3 Z", weightNum: 1, weightDen: 6, label: "1/6", cx: 130, cy: 108 },
      { id: "t-arr-der", d: "M 150 22 L 213 131 L 150 167.3 Z", weightNum: 1, weightDen: 6, label: "1/6", cx: 170, cy: 108 },
      { id: "t-med-izq", d: "M 87 131 L 24 240 L 150 167.3 Z", weightNum: 1, weightDen: 6, label: "1/6", cx: 88, cy: 179 },
      { id: "t-med-der", d: "M 213 131 L 276 240 L 150 167.3 Z", weightNum: 1, weightDen: 6, label: "1/6", cx: 212, cy: 179 },
      { id: "t-aba-izq", d: "M 24 240 L 150 240 L 150 167.3 Z", weightNum: 1, weightDen: 6, label: "1/6", cx: 112, cy: 217 },
      { id: "t-aba-der", d: "M 150 240 L 276 240 L 150 167.3 Z", weightNum: 1, weightDen: 6, label: "1/6", cx: 188, cy: 217 },
    ],
  },
};

/** Suma exacta (como fracción irreducible) del área de las piezas marcadas. */
export function sumPuzzleArea(
  puzzleId: FractionPuzzleId,
  marked: boolean[],
): { numerator: number; denominator: number } {
  const puzzle = FRACTION_PUZZLES[puzzleId];
  let num = 0;
  let den = 1;
  puzzle.pieces.forEach((piece, index) => {
    if (!marked[index]) return;
    num = num * piece.weightDen + piece.weightNum * den;
    den *= piece.weightDen;
    const g = gcd(num, den);
    num /= g;
    den /= g;
  });
  return { numerator: num, denominator: den };
}

/** Comprueba de forma exacta si el área marcada equivale a `targetNum / targetDen`. */
export function isPuzzleAreaCorrect(
  puzzleId: FractionPuzzleId,
  marked: boolean[],
  targetNum: number,
  targetDen: number,
): boolean {
  if (targetDen < 1) return false;
  const area = sumPuzzleArea(puzzleId, marked);
  return area.numerator * targetDen === targetNum * area.denominator;
}
