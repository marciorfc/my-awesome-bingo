import type { BingoSquareData } from '../types';

interface BingoSquareProps {
  square: BingoSquareData;
  isWinning: boolean;
  onClick: () => void;
}

export function BingoSquare({ square, isWinning, onClick }: BingoSquareProps) {
  const baseClasses =
    'relative flex items-center justify-center p-2 text-center border-2 rounded-lg transition-all duration-200 select-none min-h-[70px] text-xs leading-tight font-semibold uppercase tracking-wider';

  const stateClasses = square.isMarked
    ? isWinning
      ? 'bg-gradient-to-br from-magenta-600 to-magenta-700 border-magenta-400 text-cyan-100 animate-[pulse_1s_ease-in-out_infinite]'
      : 'bg-gradient-to-br from-cyan-600 to-cyan-700 border-cyan-400 text-slate-900 shadow-lg'
    : 'bg-slate-800/40 border-slate-600 text-cyan-300 hover:border-cyan-500 hover:bg-slate-800/60 active:bg-slate-700/60';

  const freeSpaceClasses = square.isFreeSpace ? 'font-black text-sm neon-magenta border-magenta-500' : '';

  return (
    <button
      onClick={onClick}
      disabled={square.isFreeSpace}
      className={`${baseClasses} ${stateClasses} ${freeSpaceClasses}`}
      style={{
        boxShadow: square.isMarked
          ? isWinning
            ? '0 0 16px rgba(255, 0, 110, 0.6), inset 0 0 16px rgba(255, 0, 110, 0.2)'
            : '0 0 12px rgba(0, 255, 136, 0.4), inset 0 0 8px rgba(0, 255, 136, 0.1)'
          : '0 0 8px rgba(0, 255, 136, 0.1)'
      }}
      aria-pressed={square.isMarked}
      aria-label={square.isFreeSpace ? 'Free space' : square.text}
    >
      <span className="wrap-break-word hyphens-auto">{square.text}</span>
      {square.isMarked && !square.isFreeSpace && (
        <span className="absolute top-1 right-1 text-cyan-300 text-lg font-black animate-[pulse_1.5s_ease-in-out_infinite]">✓</span>
      )}
    </button>
  );
}
