import { useState } from "react";
import { RotateCcw } from "lucide-react";

const INITIAL_BOARD: (number | null)[][] = [
  [5, 3, null, null, 7, null, null, null, null],
  [6, null, null, 1, 9, 5, null, null, null],
  [null, 9, 8, null, null, null, null, 6, null],
  [8, null, null, null, 6, null, null, null, 3],
  [4, null, null, 8, null, 3, null, null, 1],
  [7, null, null, null, 2, null, null, null, 6],
  [null, 6, null, null, null, null, 2, 8, null],
  [null, null, null, 4, 1, 9, null, null, 5],
  [null, null, null, null, 8, null, null, 7, 9],
];

export const SudokuBoard = () => {
  const [board, setBoard] = useState<(number | null)[][]>(() =>
    INITIAL_BOARD.map((row) => [...row])
  );
  const [selected, setSelected] = useState<{ row: number; col: number }>({
    row: 0,
    col: 2,
  });

  const isFixed = (r: number, c: number) => INITIAL_BOARD[r][c] !== null;

  const handleNumberInput = (num: number | null) => {
    if (isFixed(selected.row, selected.col)) return;
    setBoard((prev) =>
      prev.map((row, rIdx) =>
        rIdx === selected.row
          ? row.map((cell, cIdx) => (cIdx === selected.col ? num : cell))
          : row
      )
    );
  };

  const handleReset = () => {
    setBoard(INITIAL_BOARD.map((row) => [...row]));
    setSelected({ row: 0, col: 2 });
  };

  const filledCount = board.flat().filter((v) => v !== null).length;

  return (
    <div className="bg-white border border-[#111016] p-4 sm:p-5 purple-offset-shadow w-full max-w-md mx-auto lg:mx-0">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#D9D7DF]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-[#7252D6] inline-block" />
          <span className="font-mono text-xs font-semibold text-[#111016]">
            sudoku.logic
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] text-[#777582]">
            {filledCount}/81 cells
          </span>
          <button
            onClick={handleReset}
            aria-label="Reset Sudoku board"
            className="inline-flex items-center gap-1 font-mono text-[11px] text-[#555363] hover:text-[#111016] border border-[#D9D7DF] px-2 py-0.5 bg-[#FAFAFA] transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* 9x9 Grid */}
      <div
        className="grid grid-cols-9 border-2 border-[#111016] aspect-square w-full select-none"
        role="grid"
        aria-label="Interactive 9 by 9 Sudoku board"
      >
        {board.map((row, rIdx) =>
          row.map((cell, cIdx) => {
            const isSelected = selected.row === rIdx && selected.col === cIdx;
            const isSameRowOrCol =
              !isSelected && (selected.row === rIdx || selected.col === cIdx);
            const fixed = isFixed(rIdx, cIdx);

            const borderRight =
              cIdx === 8
                ? ""
                : (cIdx + 1) % 3 === 0
                  ? "border-r-2 border-r-[#111016]"
                  : "border-r border-r-[#D9D7DF]";
            const borderBottom =
              rIdx === 8
                ? ""
                : (rIdx + 1) % 3 === 0
                  ? "border-b-2 border-b-[#111016]"
                  : "border-b border-b-[#D9D7DF]";

            return (
              <button
                key={`${rIdx}-${cIdx}`}
                type="button"
                onClick={() => setSelected({ row: rIdx, col: cIdx })}
                aria-label={`Row ${rIdx + 1} Column ${cIdx + 1}${cell ? `, value ${cell}` : ", empty"}`}
                className={`flex items-center justify-center text-xs sm:text-sm font-mono transition-colors focus:outline-none ${borderRight} ${borderBottom} ${
                  isSelected
                    ? "bg-[#7252D6] text-white font-bold"
                    : isSameRowOrCol
                      ? "bg-[#E9E2FF]/65 text-[#111016]"
                      : fixed
                        ? "bg-[#FAFAFA] text-[#111016] font-semibold"
                        : "bg-white text-[#7252D6] font-medium hover:bg-[#E9E2FF]/35"
                }`}
              >
                {cell ?? ""}
              </button>
            );
          })
        )}
      </div>

      {/* Compact Number Pad */}
      <div className="mt-3 flex items-center justify-between gap-1">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => handleNumberInput(n)}
            disabled={isFixed(selected.row, selected.col)}
            className="flex-1 py-1.5 text-xs font-mono border border-[#D9D7DF] bg-white text-[#111016] hover:border-[#7252D6] hover:bg-[#E9E2FF]/40 disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
};
