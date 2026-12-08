"use client";

import { RotateCcw } from "lucide-react";
import { FRACTION_PUZZLES, type FractionPuzzleId } from "@/lib/lesson/fraction-puzzles";

type FractionPuzzleFigureProps = {
  puzzleId: FractionPuzzleId;
  marked: boolean[];
  onToggle: (index: number) => void;
  onReset?: () => void;
  disabled?: boolean;
  /** Muestra la fracción de área de cada pieza (útil tras comprobar para entender el porqué). */
  showWeights?: boolean;
  status?: "correct" | "incorrect" | null;
};

/**
 * Figura interactiva estilo Brilliant para puzles de fracciones por área:
 * piezas limpias sobre blanco con bordes gruesos en tinta y relleno azul cobalto al tocar.
 */
export function FractionPuzzleFigure({
  puzzleId,
  marked,
  onToggle,
  onReset,
  disabled = false,
  showWeights = false,
  status = null,
}: FractionPuzzleFigureProps) {
  const puzzle = FRACTION_PUZZLES[puzzleId];
  const anyMarked = marked.some(Boolean);

  const fillActive =
    status === "correct"
      ? "#22c55e"
      : status === "incorrect"
        ? "#f59e0b"
        : "#6886ff";

  return (
    <div className="flex flex-col items-center gap-3" data-testid={`fraction-puzzle-${puzzleId}`}>
      <svg
        viewBox={puzzle.viewBox}
        className="h-auto w-full max-w-[300px] select-none drop-shadow-[0_2px_8px_rgba(15,23,42,0.06)]"
        role="group"
        aria-label={`Piezas de ${puzzle.nombreFigura}`}
      >
        {puzzle.pieces.map((piece, index) => {
          const on = Boolean(marked[index]);
          return (
            <g key={piece.id}>
              <path
                d={piece.d}
                fill={on ? fillActive : "#ffffff"}
                fillOpacity={on ? 0.92 : 1}
                stroke="#1b2433"
                strokeWidth={3.2}
                strokeLinejoin="round"
                onClick={disabled ? undefined : () => onToggle(index)}
                onKeyDown={
                  disabled
                    ? undefined
                    : (event) => {
                        if (event.key === " " || event.key === "Enter") {
                          event.preventDefault();
                          onToggle(index);
                        }
                      }
                }
                role="button"
                tabIndex={disabled ? -1 : 0}
                aria-pressed={on}
                aria-label={`Pieza ${index + 1} (${on ? "coloreada" : "sin colorear"})`}
                data-testid={`fraction-piece-${index}`}
                className={
                  disabled
                    ? "transition-colors duration-150"
                    : "cursor-pointer transition-all duration-150 hover:brightness-95 focus:outline-none"
                }
              />
              {showWeights ? (
                <text
                  x={piece.cx}
                  y={piece.cy + 5}
                  textAnchor="middle"
                  fontSize={16}
                  fontWeight={800}
                  fill={on ? "#ffffff" : "#475569"}
                  className="pointer-events-none select-none"
                >
                  {piece.label}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>

      {!disabled && onReset ? (
        <button
          type="button"
          onClick={onReset}
          disabled={!anyMarked}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-[#526077] transition hover:bg-[#1b2433]/8 hover:text-[#1b2433] disabled:opacity-35"
          data-testid="fraction-puzzle-reset"
        >
          <RotateCcw className="size-3.5" aria-hidden />
          Empezar de nuevo
        </button>
      ) : null}
    </div>
  );
}
